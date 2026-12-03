"""
Build the screenshot tours for solution, suite, industry and product pages.

Source: the <Shot> images of the /odoo-guides/ series (public/odoo-guides/),
which already carry descriptive alt text, a plain caption and their real size,
plus the Construction Cloud shots in src/data/construction-cloud.ts.

Output:
  public/shots/<product>/<name>.webp       full size (as published in the guide)
  public/shots/<product>/<name>-640.webp   640px wide copy for the grid
  src/data/solution-gallery.ts             page key -> shots + demo/guide/PDF links

Every image used was looked at and OCR-checked for client names, people,
phone numbers, emails, logins and server addresses. Anything that failed is
listed in scripts/solution-gallery-reject.tsv with the reason, so a rerun cannot bring it back.

Run from the repo root:  python scripts/gen-solution-gallery.py
"""
import glob
import json
import os
import re
import shutil
import sys
from datetime import date

import yaml
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, 'public')


def read(p):
    with open(p, encoding='utf8') as f:
        return f.read()


TODAY = os.environ.get('GALLERY_TODAY', date.today().isoformat())
CAP = 12          # images on a suite, industry or solution page
CAP_PRODUCT = 10  # images on a single module page
SMALL_W = 640
MAX_BYTES = 200_000

# Guide images that must never appear in a tour: path<TAB>reason, one per line.
REJECT_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'solution-gallery-reject.tsv')
REJECT = {}
if os.path.exists(REJECT_FILE):
    for line in read(REJECT_FILE).splitlines():
        if line.strip() and not line.startswith('#'):
            src, _, why = line.partition(chr(9))
            REJECT[src.strip()] = why.strip()

# Page key -> guide series (hub slugs). The first hub gives the guide, PDF and
# demo links under the grid. Product pages are matched automatically through
# the guides' `modules:` front matter.
PAGES = {
    # suites
    'suites/construction': ['odoo-construction-management'],
    'suites/real-estate': ['odoo-real-estate-management', 'odoo-rental-management'],
    'suites/restaurant': ['odoo-restaurant-management', 'odoo-pos-kitchen-display-screen', 'odoo-cloud-kitchen-qr-table-ordering'],
    'suites/retail': ['odoo-pos-add-ons', 'odoo-label-printing'],
    'suites/garage': ['odoo-garage-management'],
    'suites/labour-camp': ['odoo-labour-camp-management'],
    'suites/auto-parts': ['odoo-auto-parts-wholesale', 'odoo-distribution-management'],
    'suites/hr-payroll': ['odoo-hrms'],
    'suites/distribution': ['odoo-distribution-management'],
    'suites/hospital': ['odoo-clinic-management', 'odoo-pharmacy-management'],
    'suites/facility-management': ['odoo-cafm-facility-maintenance'],
    'suites/salon-spa': ['odoo-salon-spa-management'],
    'suites/transport-logistics': ['odoo-transport-management', 'odoo-freight-forwarding'],
    'suites/project-work-tracker': ['odoo-project-management', 'odoo-employee-work-tracker'],
    'suites/gym': ['odoo-gym-management'],
    'suites/school': ['odoo-school-management'],
    'suites/hotel': ['odoo-hotel-management'],
    'suites/jewellery': ['odoo-jewellery-management'],
    'suites/travel-agency': ['odoo-travel-agency-management'],
    'suites/print-suite': ['odoo-printing-press-management', 'odoo-label-printing'],
    'suites/rental': ['odoo-rental-management', 'odoo-equipment-rental-management'],
    'suites/accounting-pro': ['odoo-accounting-pro'],
    'suites/integrations': ['odoo-shopify-connector', 'odoo-sales-messaging-tools'],
    # industries
    'industries/car-wash': ['odoo-car-wash-management', 'odoo-appointment-booking'],
    'industries/coworking-space': ['odoo-coworking-space-management'],
    'industries/equipment-rental': ['odoo-equipment-rental-management'],
    'industries/event-management': ['odoo-event-management'],
    'industries/facility-management': ['odoo-cafm-facility-maintenance'],
    'industries/freight-forwarding': ['odoo-freight-forwarding'],
    'industries/fuel-station': ['odoo-petrol-pump-management'],
    'industries/gym-fitness': ['odoo-gym-management'],
    'industries/hospital-management': ['odoo-clinic-management'],
    'industries/insurance-brokerage': ['odoo-insurance-broker-management'],
    'industries/jewellery-retail': ['odoo-jewellery-management'],
    'industries/laundry-dry-cleaning': ['odoo-laundry-management'],
    'industries/legal-practice': ['odoo-law-firm-management'],
    'industries/logistics-transport': ['odoo-transport-management'],
    'industries/manufacturing-industry': ['odoo-shop-floor-control'],
    'industries/printing-press': ['odoo-printing-press-management'],
    'industries/real-estate': ['odoo-real-estate-management', 'odoo-rental-management'],
    'industries/restaurant-fnb': ['odoo-restaurant-management', 'odoo-cloud-kitchen-qr-table-ordering'],
    'industries/retail-stores': ['odoo-pos-add-ons', 'odoo-label-printing'],
    'industries/salon-spa': ['odoo-salon-spa-management'],
    'industries/school-management': ['odoo-school-management'],
    'industries/solar-epc': ['odoo-solar-epc-project-management'],
    'industries/travel-agency': ['odoo-travel-agency-management'],
    'industries/veterinary-clinic': ['odoo-veterinary-clinic-management'],
    'industries/water-delivery': ['odoo-water-delivery-management'],
    # solutions without an /industries/ twin (twins fall back to the industry key)
    'solutions/agriculture': ['odoo-farm-management'],
    'solutions/automotive-workshop': ['odoo-garage-management'],
    'solutions/clinic-management': ['odoo-clinic-management'],
    'solutions/construction': ['odoo-construction-management'],
    'solutions/dental-clinic': ['odoo-clinic-management'],
    'solutions/distribution-fmcg': ['odoo-distribution-management'],
    'solutions/hotel-hospitality': ['odoo-hotel-management'],
    'solutions/pharmacy': ['odoo-pharmacy-management'],
    'solutions/professional-services': ['odoo-project-management', 'odoo-helpdesk-community'],
    'solutions/supermarket': ['odoo-pos-add-ons', 'odoo-label-printing', 'odoo-weighbridge-management'],
    'solutions/university-college': ['odoo-school-management'],
}


def load_guides():
    guides = {}
    for f in glob.glob(os.path.join(ROOT, 'src/content/guides/*.mdx')):
        t = read(f)
        m = re.match(r'---\r?\n(.*?)\r?\n---', t, re.S)
        fm = yaml.safe_load(m.group(1)) if m else {}
        slug = os.path.basename(f)[:-4]
        shots = []
        for s in re.finditer(r'<Shot\s+([^>]*?)/>', t, re.S):
            a = s.group(1)

            def g(k):
                mm = re.search(k + r'=(?:"([^"]*)"|\{(\d+)\})', a)
                return (mm.group(1) or mm.group(2)) if mm else None
            d = {k: g(k) for k in ('src', 'alt', 'width', 'height', 'caption')}
            if d['src'] and d['alt'] and d['width'] and d['height']:
                shots.append(d)
        guides[slug] = {
            'series': fm.get('series') or slug,
            'order': fm.get('seriesOrder') or 0,
            'published': str(fm.get('published')),
            'demo': fm.get('demo'),
            'pdf': (fm.get('pdf') or {}).get('url'),
            'modules': [x.get('technical') for x in (fm.get('modules') or []) if isinstance(x, dict)],
            'shots': shots,
        }
    return guides


def usable(s):
    return s['src'] not in REJECT and os.path.exists(PUB + s['src'])


def round_robin(lists, cap):
    out, seen, i = [], set(), 0
    while len(out) < cap and any(i < len(l) for l in lists):
        for l in lists:
            if i < len(l) and l[i]['src'] not in seen and len(out) < cap:
                out.append(l[i])
                seen.add(l[i]['src'])
        i += 1
    return out


def links_for(guides, hub):
    fm = guides.get(hub)
    if not fm:
        return {}
    pdf = fm['pdf'] if fm['pdf'] and os.path.exists(PUB + fm['pdf']) else None
    demo = fm['demo'] if isinstance(fm['demo'], dict) and fm['demo'].get('url') else None
    live = fm['published'] <= TODAY
    return {
        'guide': f'/odoo-guides/{hub}/' if live else None,
        'pdf': pdf if live else None,
        'demo': {'url': demo['url'], 'label': demo.get('label', '')} if demo else None,
    }


def cc_shots():
    """Construction Cloud desktop shots, one or two per feature."""
    t = read(os.path.join(ROOT, 'src/data/construction-cloud.ts'))
    out = []
    for m in re.finditer(r"desk\('([^']+)',\s*'((?:[^'\\]|\\.)*)',\s*'((?:[^'\\]|\\.)*)'\)", t):
        name, alt, cap = m.groups()
        out.append({'src': f'/software/construction-cloud/{name}.webp', 'alt': alt.replace("\\'", "'"),
                    'caption': cap.replace("\\'", "'"), 'width': '1400', 'height': '875'})
    return out


def product_of(src):
    # /odoo-guides/<chapter>/<file>.webp -> <chapter without the odoo- prefix>
    parts = src.strip('/').split('/')
    return re.sub(r'^odoo-', '', parts[-2])


def main():
    guides = load_guides()
    hubs = {}
    for s, g in guides.items():
        hubs.setdefault(g['series'], []).append(s)
    for h in hubs:
        hubs[h].sort(key=lambda c: guides[c]['order'])

    pages = {}
    for key, hl in PAGES.items():
        lists = [[s for s in guides[c]['shots'] if usable(s)] for h in hl for c in hubs.get(h, [])]
        shots = round_robin(lists, CAP)
        if shots:
            pages[key] = {**links_for(guides, hl[0]), 'shots': shots}

    # Product pages: every guide that lists the module, the module's own first.
    # Keys follow the live slug: technical name with hyphens. A key with no
    # product page is simply never read.
    product_slugs = {m for g in guides.values() for m in g['modules'] if m}
    for tech in sorted(product_slugs):
        gl = [c for c, g in guides.items() if tech in g['modules']]
        if not gl:
            continue
        gl.sort(key=lambda c: (guides[c]['modules'].index(tech), guides[c]['order']))
        shots = round_robin([[s for s in guides[c]['shots'] if usable(s)] for c in gl], CAP_PRODUCT)
        if len(shots) >= 3:
            hub = guides[gl[0]]['series']
            pages['products/' + tech.replace('_', '-')] = {**links_for(guides, hub), 'shots': shots}

    # Construction Cloud: the hosted product page.
    cc = [s for s in cc_shots() if os.path.exists(PUB + s['src'])]
    cc_index_already = {'/software/construction-cloud/home.webp', '/software/construction-cloud/executive-dashboard.webp'}
    cc = [s for s in cc if s['src'] not in cc_index_already][:CAP]
    if cc:
        pages['software/construction-cloud'] = {'guide': '/software/construction-cloud/guide/', 'pdf': None, 'demo': None, 'shots': cc}

    if '--plan' in sys.argv:
        # List the chosen source images (for review) and stop before writing.
        for src in sorted({s['src'] for v in pages.values() for s in v['shots']}):
            print(src)
        return

    # Copy images, make the 640px copies, build the shot table.
    shot_table = {}
    for v in pages.values():
        for s in v['shots']:
            if s['src'] in shot_table:
                continue
            src_path = PUB + s['src']
            if s['src'].startswith('/software/'):
                prod = 'construction-cloud'
            else:
                prod = product_of(s['src'])
            name = os.path.splitext(os.path.basename(s['src']))[0]
            rel = f'/shots/{prod}/{name}.webp'
            rel_small = f'/shots/{prod}/{name}-{SMALL_W}.webp'
            dst, dst_small = PUB + rel, PUB + rel_small
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            w, h = int(s['width']), int(s['height'])
            if not os.path.exists(dst):
                im = Image.open(src_path)
                w, h = im.size
                if os.path.getsize(src_path) <= MAX_BYTES and src_path.endswith('.webp'):
                    shutil.copyfile(src_path, dst)
                else:
                    im.convert('RGB').save(dst, 'WEBP', quality=78, method=6)
            with Image.open(dst) as im:
                w, h = im.size
                if not os.path.exists(dst_small):
                    sh = round(h * SMALL_W / w)
                    im.convert('RGB').resize((SMALL_W, sh), Image.LANCZOS).save(dst_small, 'WEBP', quality=72, method=6)
            caption = (s.get('caption') or s['alt'].split(',')[0]).strip()
            shot_table[s['src']] = {
                'src': rel, 'small': rel_small, 'w': w, 'h': h, 'sw': SMALL_W,
                'alt': s['alt'].strip(), 'caption': caption,
            }

    # Drop files a previous run wrote that no page uses any more.
    keep = {os.path.normpath(PUB + v[k]) for v in shot_table.values() for k in ('src', 'small')}
    for f in glob.glob(os.path.join(PUB, 'shots', '*', '*.webp')):
        if os.path.normpath(f) not in keep:
            os.remove(f)

    ids = {src: i for i, src in enumerate(sorted(shot_table))}
    shots_out = [shot_table[src] for src in sorted(shot_table)]
    pages_out = {}
    for k in sorted(pages):
        v = pages[k]
        entry = {'shots': [ids[s['src']] for s in v['shots']]}
        for f in ('demo', 'guide', 'pdf'):
            if v.get(f):
                entry[f] = v[f]
        pages_out[k] = entry

    ts = [
        '/*',
        ' * Screenshot tours for solution, suite, industry and product pages.',
        ' * GENERATED by scripts/gen-solution-gallery.py from the /odoo-guides/ shots;',
        ' * edit that script (page map, reject list) and rerun, do not hand-edit.',
        ' */',
        '',
        'export interface GalleryShot { src: string; small: string; w: number; h: number; sw: number; alt: string; caption: string }',
        'export interface PageGallery { shots: GalleryShot[]; demo?: { url: string; label?: string }; guide?: string; pdf?: string }',
        'interface RawPage { shots: number[]; demo?: { url: string; label?: string }; guide?: string; pdf?: string }',
        '',
        f'const SHOTS: GalleryShot[] = {json.dumps(shots_out, indent=1, ensure_ascii=False)};',
        '',
        f'const PAGES: Record<string, RawPage> = {json.dumps(pages_out, indent=1, ensure_ascii=False)};',
        '',
        '/** The tour for a page key such as "suites/garage", or undefined. */',
        'export function pageGallery(key: string): PageGallery | undefined {',
        '  const p = PAGES[key];',
        '  return p ? { ...p, shots: p.shots.map((i) => SHOTS[i]) } : undefined;',
        '}',
        '',
        'export const GALLERY_PAGES = Object.keys(PAGES);',
        '',
    ]
    with open(os.path.join(ROOT, 'src/data/solution-gallery.ts'), 'w', encoding='utf8', newline='\n') as f:
        f.write('\n'.join(ts))
    for k in sorted(pages):
        print(len(pages[k]['shots']), k)
    print('images', len(shots_out), 'pages', len(pages))


if __name__ == '__main__':
    main()
