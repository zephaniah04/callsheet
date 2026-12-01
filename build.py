#!/usr/bin/env python3
"""Build the single-file Callsheet preview from src/.

    python3 build.py            -> writes dist/callsheet.html

The output is one HTML page (no build tools, no dependencies): page frame,
both modes and the shared store, stitched in the order below."""
import pathlib
ROOT = pathlib.Path(__file__).resolve().parent
SRC = ROOT / 'src'
read = lambda p: (SRC / p).read_text(encoding='utf8').rstrip('\n')

CSS = ['shell/frame.css', 'quest/quest.css', 'clean/clean.css', 'shell/modes.css']
JS = ['shell/helpers.js', 'quest/quest.js', 'clean/clean.js', 'shell/store.js']

page = '\n'.join([
    '<!doctype html><html lang="en"><head><meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">',
    '<title>Callsheet</title>',
    read('shell/head.html'),
    '<style>', *map(read, CSS), '</style></head><body>',
    read('shell/body.html'),
    '<script>', *map(read, JS), '</script></body></html>',
])
out = ROOT / 'dist' / 'callsheet.html'
out.parent.mkdir(exist_ok=True)
out.write_text(page, encoding='utf8')
print(f'wrote {out.relative_to(ROOT)} ({len(page)//1024} KB)')
