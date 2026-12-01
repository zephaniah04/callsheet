#!/usr/bin/env python3
"""Build Callsheet from src/.

    python3 build.py   -> dist/callsheet.html  (browser preview with the phone frame)
                       -> www/index.html       (the Android app, full screen, wrapped by Capacitor)

The app version comes from package.json ("version"); a release tag vX.Y.Z must match it.
No build tools or dependencies: the page is stitched from the files below, in order."""
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent
SRC = ROOT / 'src'
read = lambda p: (SRC / p).read_text(encoding='utf8').rstrip('\n')
VERSION = json.loads((ROOT / 'package.json').read_text(encoding='utf8'))['version']
REPO = 'zephaniah04/callsheet'

CSS = ['shell/frame.css', 'quest/quest.css', 'clean/clean.css', 'shell/modes.css', 'shell/native.css']
JS = ['shell/helpers.js', 'quest/quest.js', 'clean/clean.js', 'shell/onboard.js', 'shell/update.js', 'shell/store.js']


def page(native):
    cls = ' class="native"' if native else ''
    return '\n'.join([
        f'<!doctype html><html lang="en"{cls}><head><meta charset="utf-8">',
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">',
        '<meta name="theme-color" content="#FAFAF9">',
        '<title>Callsheet</title>',
        read('shell/head.html'),
        '<style>', *map(read, CSS), '</style></head><body>',
        read('shell/body.html'),
        f'<script>window.CALLSHEET={{version:"{VERSION}",repo:"{REPO}",native:{str(native).lower()}}};</script>',
        '<script>', *map(read, JS), '</script></body></html>',
    ])


for path, native in [(ROOT / 'dist' / 'callsheet.html', False), (ROOT / 'www' / 'index.html', True)]:
    out = page(native)
    path.parent.mkdir(exist_ok=True)
    path.write_text(out, encoding='utf8')
    print(f'wrote {path.relative_to(ROOT)} ({len(out)//1024} KB, v{VERSION})')
