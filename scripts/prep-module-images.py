"""Add web imagery for catalogue modules that have none yet.

For every module in src/data/modules-catalog.ts without an entry in
src/data/module-media.ts, reads static/description/ from the odoostore branch
(19.0 first, then 20.0) with git, and writes public/modules/<tech>/:
icon.png (160px max), banner.jpg (1000px wide, q72) and up to three shots.
Existing entries are left alone.

    python scripts/prep-module-images.py path/to/odoostore-repo
"""
import io
import json
import re
import subprocess
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
REPO = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT.parent / 'odoostore-19'
MEDIA = ROOT / 'src' / 'data' / 'module-media.ts'
CAT = ROOT / 'src' / 'data' / 'modules-catalog.ts'
OUT = ROOT / 'public' / 'modules'


def load(path, marker):
    s = path.read_text(encoding='utf-8')
    b = s[s.index(marker):]
    return s, json.loads(b[b.index('{'):b.rindex('}') + 1])


def git_ls(branch, tech):
    r = subprocess.run(['git', '-C', str(REPO), 'ls-tree', '--name-only', f'{branch}:{tech}/static/description/'],
                       capture_output=True, text=True)
    return r.stdout.split() if r.returncode == 0 else []


def git_blob(branch, path):
    return subprocess.run(['git', '-C', str(REPO), 'show', f'{branch}:{path}'], capture_output=True, check=True).stdout


def to_jpg(raw, dest, width=1000):
    im = Image.open(io.BytesIO(raw)).convert('RGB')
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(dest, 'JPEG', quality=72, optimize=True, progressive=True)
    return im.width, im.height


def main():
    head, media = load(MEDIA, 'export const MODULE_MEDIA')
    _, cat = load(CAT, 'export const MODULE_CATALOG')
    added = []
    for entry in cat.values():
        tech = entry['technical']
        if tech in media:
            continue
        for branch in ('origin/19.0', 'origin/20.0'):
            files = git_ls(branch, tech)
            if files:
                break
        if not files:
            continue
        base = f'{tech}/static/description/'
        d = OUT / tech
        d.mkdir(parents=True, exist_ok=True)
        item = {'icon': '', 'banner': '', 'shots': []}
        if 'icon.png' in files:
            im = Image.open(io.BytesIO(git_blob(branch, base + 'icon.png')))
            im.thumbnail((160, 160))
            im.save(d / 'icon.png', optimize=True)
            item['icon'] = f'/modules/{tech}/icon.png'
        banner = next((f for f in files if re.fullmatch(r'banner\.(png|jpe?g)', f)), None)
        if banner:
            w, h = to_jpg(git_blob(branch, base + banner), d / 'banner.jpg')
            item.update(banner=f'/modules/{tech}/banner.jpg', bannerW=w, bannerH=h)
        shots = sorted(f for f in files if re.match(r'(shot|screenshot)', f) and f.endswith(('.png', '.jpg', '.jpeg')))
        for i, f in enumerate(shots[:3], 1):
            w, h = to_jpg(git_blob(branch, base + f), d / f'shot-{i}.jpg')
            item['shots'].append({'src': f'/modules/{tech}/shot-{i}.jpg', 'w': w, 'h': h})
        if not item['icon'] and not item['banner'] and not item['shots']:
            d.rmdir()
            continue
        media[tech] = item
        added.append(tech)
    prefix = head[:head.index('export const MODULE_MEDIA')]
    body = json.dumps(dict(sorted(media.items())), indent=1, ensure_ascii=False)
    MEDIA.write_text(prefix + 'export const MODULE_MEDIA: Record<string, ModuleMedia> = ' + body + ';\n', encoding='utf-8')
    print(len(added), 'added:', ' '.join(added), file=sys.stderr)


if __name__ == '__main__':
    main()
