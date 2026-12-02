/**
 * Open roles, shared by /careers/ and /careers/apply/.
 *
 * Lifted out of careers.astro so the application form's role list cannot drift
 * from the roles actually advertised. An applicant picking a role that is no
 * longer listed, or a listed role missing from the dropdown, both come from
 * keeping two copies.
 */

export interface Role {
  title: string;
  type: string;
  desc: string;
}

export const ROLES: Role[] = [
  {
    title: 'Senior Odoo Developer (Python + OWL)',
    type: 'Full-time · Remote',
    desc: '5+ years Odoo. Deep Python, PostgreSQL, and OWL framework experience. You will own modules end-to-end.',
  },
  {
    title: 'Odoo Functional Consultant',
    type: 'Full-time · Remote',
    desc: '4+ years functional Odoo. Lead discovery, design workflows, run UAT, train users - across industries.',
  },
  {
    title: 'Odoo Project Manager',
    type: 'Full-time · Remote',
    desc: 'Run multi-country Odoo rollouts. Stakeholder communication, scope control, delivery discipline.',
  },
  {
    title: 'DevOps / SRE (Odoo)',
    type: 'Full-time · Remote',
    desc: 'Docker, PostgreSQL, Cloudflare, Nginx. Multi-tenant SaaS operations, backups, monitoring.',
  },
  {
    title: 'QA Engineer (Odoo)',
    type: 'Full-time · Remote',
    desc: 'Automated and manual QA for Odoo modules. pytest, tours, regression suites.',
  },
  {
    title: 'Business Development (GCC)',
    type: 'Full-time · Riyadh/Dubai',
    desc: 'Own pipeline in KSA, UAE, Qatar. Consultative sales, 5+ years in enterprise software.',
  },
];

/** The catch-all the "Don't see your role?" path uses. Also a dropdown option. */
export const OPEN_APPLICATION = 'Open application (role not listed)';
