#!/usr/bin/env python3
"""Print the next N untranslated guides in the same block format save-translations.py accepts."""
import re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
n = int(sys.argv[1]) if len(sys.argv) > 1 else 20
todo = [f for f in sorted((ROOT/'data/guides').glob('*.md')) if not (ROOT/'data-vi/guides'/f.name).exists()]
print(f'# remaining: {len(todo)}', file=sys.stderr)
for f in todo[:n]:
    m = re.match(r'---\n(.*?)\n---\n?(.*)', f.read_text(), re.S)
    fm, body = m.groups()
    g = lambda k: (re.search(rf'^{k}:\s*(.*)$', fm, re.M) or [None, ''])[1].strip().strip("'\"")
    print(f'@@@ guides/{f.stem}\nT: {g("title")}\nD: {g("description")}\n---\n{body.strip()}\n')
