import re
base=open('dist/base.html').read()
def rep(a,b):
    global base
    assert a in base, a[:70]; base=base.replace(a,b,1)
rep("it.type === 'orb' || it.type === 'mo' ||","it.type === 'orb' || it.type === 'mo' || it.type === 'sticker' ||")
rep("    else if (it.type === 'orb') it.size = Math.max(6, (o.size || 40) * k);","    else if (it.type === 'orb') it.size = Math.max(6, (o.size || 40) * k);\n    else if (it.type === 'sticker') it.size = Math.max(24, (o.size || 120) * k);")
css=open('src/extra.css').read()
rep("</style>", css+"\n</style>")
js=open('src/chemdraw2.js').read()+'\n'+open('src/stickers.js').read()+'\n'+open('src/stickers2.js').read()+"\ntry { buildBar2(); render(); } catch (e) { console.error(e); }\n"
idx=base.rindex('</body>')
base=base[:idx]+'<script>\n'+js+'\n</script>\n'+base[idx:]
meta='<meta name="claude:search" content="MolSketch is a chemical structure drawing app like ChemDraw with apparatus, 3D, spectra, orbitals and a Sticker Studio with 10,000+ chemistry stickers in 13 languages. Draw molecules, reactions and lab setups, and turn molecules into stickers in the built-in design studio.">'
base=base.replace('</title>','</title>'+meta,1)
open('dist/index.html','w').write(base)
