#!/usr/bin/env python3
"""Релиз сайта: python3 tools/release.py 36
Проверяет, что список возможностей (about.js) сверен с этим релизом, и ставит номер версии всем скриптам."""
import re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
n = int(sys.argv[1])
page = root / 'index.html'
rev = int(re.search(r'rev:(\d+)', (root / 'about.js').read_text('utf8')).group(1))
if rev != n:
    sys.exit(f'СТОП: about.js сверен с релизом {rev}, а выпускаем {n}. Пройди список возможностей, поправь текст и поставь rev:{n}.')
html, k = re.subn(r'src="(\w+)\.js(?:\?v=\d+)?"', rf'src="\1.js?v={n}"', page.read_text('utf8'))
page.write_text(html, 'utf8')
print(f'Релиз {n}: версия проставлена в {k} скриптах, список возможностей сверен')
