---
id: glide-3dfx-texture
name: "Glide 3DFX texture (3DF)"
also_known_as: []
kinds: ["texture"]
extensions: ["3df"]
mime_types: []
platforms: []
developers: []
first_released: "~1996"
date_basis: "estimate, with a sourced limit of >=1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["glide3DFXTexture"]
opened_by: "nothing found"
status: draft
needs: ["date", "versions", "specification", "reverse engineering"]
---

# Glide 3DFX texture (3DF)

No description yet.

## How to recognise it

Names other tools give it: `Glide 3DFX Texture`, `3DFX texture format`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| texus (run by dexvert, wine) | original program |
| 3dfx TexUS library (source published) | original program: the file begins with a "proprietary source code" notice, so check the licence before reuse; which file types read.c accepts was not confirmed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/Glide_(API)>
- Notes: TexUS manual, section 4: ASCII header then data

## Samples

- [dexvert samples: glide3DFXTexture](https://sembiance.com/fileFormatSamples/image/glide3DFXTexture/)

## Original software

- TEXUS.EXE; DOS or Windows, not stated which; full program
- Where: dexvert's script names a DiscMaster copy of TEXUS.EXE
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- the TexUS manual documents the header
- the texture data layouts still have to be worked out or read from the manual

## Sources

- Date: <https://raw.githubusercontent.com/sezero/glide/master/swlibs/texus2/lib/read.c>
- [dexvert: `src/format/image/glide3DFXTexture.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/glide3DFXTexture.js)
- <https://raw.githubusercontent.com/sezero/glide/master/swlibs/texus2/lib/read.c>
- <https://users.cg.tuwien.ac.at/wimmer/view3dx/TEXUS.html>
- [dexvert: `src/program/image/texus.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/program/image/texus.js)
