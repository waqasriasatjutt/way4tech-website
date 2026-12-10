/**
 * POST /api/apply
 * Accepts a job application from /careers/apply/ and files it in Odoo.
 *
 * WHY THIS EXISTS
 *
 * /careers/ sent applicants to /contact/, which is the sales enquiry form. Every
 * application therefore arrived as a crm.lead carrying the 'Website Enquiry' tag,
 * which is the tag the sales acknowledgement automation fires on and the tag used
 * to measure what the website produces commercially.
 *
 * Measured on 2026-12-03: of the 35 leads tagged 'Website Enquiry' since
 * 2026-09-05, 32 were job applications. The sales pipeline was 91% recruitment
 * traffic, the acknowledgement mail was greeting applicants as prospects, and the
 * three real buyers in there were invisible without reading every record.
 *
 * Applications filed here are tagged 'Job Application' and NOT 'Website Enquiry',
 * so filtering on 'Website Enquiry' now returns buyers only, and the sales
 * acknowledgement never reaches a candidate.
 *
 * NOTE ON THE MODEL: hr_recruitment is NOT installed on portal.way4tech.com
 * (checked - state 'uninstalled'), so hr.applicant does not exist and installing
 * a module on the live portal is a production change that needs Waqas's approval.
 * Until then an application is a tagged crm.lead, which keeps it out of the sales
 * filter and loses nothing. Switch the model here once recruitment is installed.
 *
 * Reuses the same env vars as api/lead.ts - no new configuration:
 *   ODOO_URL, ODOO_DB, ODOO_USER, ODOO_PASSWORD
 */

interface Env {
  ODOO_URL: string;
  ODOO_DB: string;
  ODOO_USER: string;
  ODOO_PASSWORD: string;
}

interface ApplyInput {
  name?: string;
  email?: string;
  phone?: string;
  role?: string;
  experience?: string;
  location?: string;
  links?: string;
  message?: string;
  landing_page?: string;
  website?: string;
  referrer?: string;
  _hp?: string; // honeypot
  /** Milliseconds the visitor spent on the form, set by the page script. */
  _elapsed?: string | number;
}

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...CORS },
  });

/** Plain text into an Odoo HTML field, keeping line breaks and neutralising markup.
 *  Same approach as api/lead.ts, where posting raw newlines collapsed every record
 *  into one run-on paragraph. */
function toHtml(text: string): string {
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
  return escaped
    .split('\n')
    .map((line) => `<p style="margin:0">${line || '&nbsp;'}</p>`)
    .join('');
}

/** Arabic-Indic and Extended Arabic-Indic digits to ASCII, so a number typed in
 *  Arabic numerals is not counted as zero digits. Carried over from api/lead.ts. */
function normaliseDigits(v: string): string {
  return v.replace(/[٠-٩۰-۹]/g, (c) => {
    const code = c.charCodeAt(0);
    const base = code >= 0x06f0 ? 0x06f0 : 0x0660;
    return String(code - base);
  });
}

function tidy(value: unknown, max = 120): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
}

async function odooCall(
  env: Env,
  path: string,
  params: Record<string, unknown>,
  cookie?: string,
): Promise<{ data: any; cookie?: string }> {
  const resp = await fetch(`${env.ODOO_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(cookie ? { Cookie: cookie } : {}) },
    body: JSON.stringify({ jsonrpc: '2.0', method: 'call', params }),
  });
  // Odoo answers with HTML on a restart or a proxy 502, and calling .json() on
  // that threw a SyntaxError that api/lead.ts used to show the visitor verbatim.
  let data: any;
  try {
    data = await resp.json<any>();
  } catch {
    const err = new Error(`Odoo did not return JSON (HTTP ${resp.status})`);
    (err as any).odooUnavailable = true;
    throw err;
  }
  if (data.error) {
    const err = new Error(`Odoo error: ${data.error.data?.message || data.error.message}`);
    (err as any).odooError = true;
    throw err;
  }
  return { data: data.result, cookie: resp.headers.get('set-cookie') || cookie };
}

/** Find a crm.tag by name, creating it only if missing. Returns null on failure:
 *  a missing tag must never cost us the application. */
async function tagId(env: Env, cookie: string | undefined, name: string): Promise<number | null> {
  try {
    const { data } = await odooCall(
      env,
      '/web/dataset/call_kw',
      {
        model: 'crm.tag',
        method: 'search_read',
        args: [[['name', '=ilike', name]], ['id']],
        kwargs: { limit: 1 },
      },
      cookie,
    );
    if (Array.isArray(data) && data.length && data[0].id) return data[0].id;
  } catch {
    // fall through to create
  }
  try {
    const { data } = await odooCall(
      env,
      '/web/dataset/call_kw',
      { model: 'crm.tag', method: 'create', args: [{ name }], kwargs: {} },
      cookie,
    );
    if (typeof data === 'number') return data;
    if (Array.isArray(data) && typeof data[0] === 'number') return data[0];
  } catch {
    // give up on the tag, keep the record
  }
  return null;
}

export const onRequestOptions: PagesFunction<Env> = () =>
  new Response(null, { status: 204, headers: CORS });

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let body: ApplyInput;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'Invalid JSON' }, 400);
  }

  if (body._hp) return json({ ok: true });

  // Time trap. The page reports how long the form was open; a script that posts
  // within two seconds of loading it is not a person typing a name, an email, a
  // phone number and a message. Answered as a success so the bot learns nothing.
  // A request with no timing at all (an older cached page) is let through.
  const elapsed = Number(body._elapsed);
  if (body._elapsed !== undefined && Number.isFinite(elapsed) && elapsed >= 0 && elapsed < 2000) {
    return json({ ok: true });
  }

  const name = (body.name || '').trim();
  const email = (body.email || '').trim();
  const role = (body.role || '').trim();
  const message = (body.message || '').trim();
  const phone = normaliseDigits((body.phone || '').trim());

  if (!name || !email || !role) {
    return json({ ok: false, error: 'Name, email and the role you are applying for are required.' }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, error: 'Please check your email address.' }, 400);
  }
  // Same country-code rule as the sales form, for the same reason: a number that
  // cannot be dialled or opened in WhatsApp from another country is unusable, and
  // the people reviewing these sit in a different country from most applicants.
  if (!phone || (phone.match(/\d/g) || []).length < 7) {
    return json({ ok: false, error: 'Please include a phone or WhatsApp number with your country code.' }, 400);
  }
  if (!/^(\+|00)/.test(phone.replace(/[\s()-]/g, ''))) {
    return json({
      ok: false,
      error: 'Please start your number with a country code, for example +92 315 411 4748.',
    }, 400);
  }

  if (!env.ODOO_URL || !env.ODOO_DB || !env.ODOO_USER || !env.ODOO_PASSWORD) {
    return json({ ok: false, error: 'Server not configured.' }, 500);
  }

  try {
    const { cookie } = await odooCall(env, '/web/session/authenticate', {
      db: env.ODOO_DB,
      login: env.ODOO_USER,
      password: env.ODOO_PASSWORD,
    });

    // 'Job Application', deliberately NOT 'Website Enquiry'. That tag drives the
    // sales acknowledgement mail and the commercial reporting, and an applicant
    // belongs in neither.
    const jobTag = await tagId(env, cookie, 'Job Application');

    const detail = [
      `Applying for: ${role}`,
      body.experience ? `Experience: ${body.experience}` : '',
      body.location ? `Based in: ${body.location}` : '',
      body.links ? `Links / CV: ${body.links}` : '',
      body.landing_page ? `Landing page: ${body.landing_page}` : '',
      body.referrer ? `Referrer: ${body.referrer}` : '',
      '',
      message || '(no covering note)',
    ].filter(Boolean);

    const vals: Record<string, unknown> = {
      name: `Job application: ${tidy(role, 70)} - ${tidy(name, 60)}`,
      contact_name: tidy(name, 120),
      email_from: email,
      phone,
      description: toHtml(detail.join('\n')),
      // 'lead', not 'opportunity'. An application is not a commercial opportunity
      // and should never carry an expected revenue or sit in the sales funnel.
      type: 'lead',
      tag_ids: jobTag ? [[6, 0, [jobTag]]] : [],
    };

    const { data: id } = await odooCall(
      env,
      '/web/dataset/call_kw',
      { model: 'crm.lead', method: 'create', args: [vals], kwargs: {} },
      cookie,
    );

    // Internal note, never a comment: mt_comment mails every follower, and
    // api/lead.ts already learned that the hard way.
    await odooCall(
      env,
      '/web/dataset/call_kw',
      {
        model: 'crm.lead',
        method: 'message_post',
        args: [[id]],
        kwargs: {
          body: toHtml(
            `Job application from the careers page\n\n` +
              `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nRole: ${role}\n` +
              (body.experience ? `Experience: ${body.experience}\n` : '') +
              (body.location ? `Based in: ${body.location}\n` : '') +
              (body.links ? `Links: ${body.links}\n` : '') +
              (body.website ? `Submitted from: ${body.website}\n` : '') +
              `\nNote:\n${message || '(none)'}`,
          ),
          message_type: 'comment',
          subtype_xmlid: 'mail.mt_note',
        },
      },
      cookie,
    ).catch(() => {});

    return json({ ok: true, id });
  } catch (e: any) {
    console.error('apply endpoint failed:', e && e.message, e && e.stack);
    return json({
      ok: false,
      error:
        'We could not save your application just now. Please email it to info@way4tech.com and we will pick it up.',
    }, 502);
  }
};
