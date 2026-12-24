"""Make the START HERE / home page from portal.template.html.
usage: python3 portable/make_portal.py <molsketch-link> <stickerlab-link> <compact|expanded> <output.html>"""
import sys, pathlib
ms, sl, ed, out = sys.argv[1:5]
t = (pathlib.Path(__file__).parent / 'portal.template.html').read_text(encoding='utf-8')
t = t.replace('{MS}', ms).replace('{SL}', sl)
for k in (' {SLHIDE}', ' {SLHIDE_AMP}'):
    t = t.replace(k, ' hidden' if ed == 'compact' else '')
pathlib.Path(out).write_text(t, encoding='utf-8')
