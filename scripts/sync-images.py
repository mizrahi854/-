#!/usr/bin/env python3
"""Rebuild the "images" list of every project from the files in public/images/p/<id>/.

After you replace, add or delete project photos, run:
    python3 scripts/sync-images.py
Files are taken in name order (00.jpg is the cover). Sizes are read with macOS `sips`.
"""
import json, pathlib, subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / 'src/data/projects.json'
EXT = {'.jpg', '.jpeg', '.png', '.webp', '.avif'}


def dims(path: pathlib.Path):
    out = subprocess.run(['sips', '-g', 'pixelWidth', '-g', 'pixelHeight', str(path)], capture_output=True, text=True).stdout
    w = h = 0
    for line in out.splitlines():
        if 'pixelWidth' in line: w = int(line.split(':')[1])
        if 'pixelHeight' in line: h = int(line.split(':')[1])
    return w, h


projects = json.loads(DATA.read_text())
for p in projects:
    folder = ROOT / 'public/images/p' / p['id']
    files = sorted(f for f in folder.glob('*') if f.suffix.lower() in EXT) if folder.exists() else []
    p['images'] = [{'src': f'/images/p/{p["id"]}/{f.name}', 'w': w, 'h': h} for f in files for (w, h) in [dims(f)]]
    print(f'{p["id"]:<18} {len(files)} images')
DATA.write_text(json.dumps(projects, ensure_ascii=False, indent=1) + '\n')
