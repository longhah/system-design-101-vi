#!/usr/bin/env python3
"""Reads translation blocks from stdin and writes data-vi/<kind>/<id>.md.

Block format:
  @@@ <kind>/<id>
  T: <title>
  D: <description>
  ---
  <markdown body>
Other front matter fields (image, tags, categories...) are copied from the English original.
"""
import re, sys, json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
q = lambda s: "'" + s.replace("'", "''") + "'"

for block in re.split(r'^@@@ ', sys.stdin.read(), flags=re.M)[1:]:
    head, _, rest = block.partition('\n')
    kind, _, id_ = head.strip().partition('/')
    meta, _, body = rest.partition('\n---\n')
    title = re.search(r'^T: (.*)$', meta, re.M).group(1).strip()
    desc = re.search(r'^D: (.*)$', meta, re.M)
    desc = desc.group(1).strip() if desc else None
    src = (ROOT / 'data' / kind / f'{id_}.md').read_text()
    m = re.match(r'---\n(.*?)\n---\n?', src, re.S)
    fm = m.group(1)
    fm = re.sub(r'^title:.*$', lambda _: 'title: ' + q(title), fm, count=1, flags=re.M)
    if desc is not None:
        fm = re.sub(r'^description:.*$', lambda _: 'description: ' + q(desc), fm, count=1, flags=re.M)
    out = ROOT / 'data-vi' / kind / f'{id_}.md'
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(f'---\n{fm}\n---\n\n{body.strip()}\n')
    print('saved', kind, id_)
