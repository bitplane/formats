---
id: glide-3dfx-texture
name: "Glide 3DFX texture (3DF)"
also_known_as: []
kinds: ["texture"]
extensions: ["3df"]
mime_types: []
platforms: []
developers: ["3dfx Interactive"]
first_released: "~1996"
date_basis: "estimate, with a sourced limit of >=1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["glide3DFXTexture"]
opened_by: "original software"
status: researched
needs: []
---

# Glide 3DFX texture (3DF)

The texture format of Glide, the programming library for the 3dfx Voodoo graphics cards of the 1990s.

## How to recognise it

Extension `.3df`. Files begin with `3df v1.` (TrID).

Names other tools give it: `Glide 3DFX Texture`, `3DFX texture format`.

## Versions and variants

The version is in the first line. TrID has seen only version 1.

## What opens it

| Program | What it does |
|---|---|
| TexUS (3dfx) | original program: shows the files, and writes `.3df` or Targa files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TexUS manual](https://users.cg.tuwien.ac.at/wimmer/view3dx/TEXUS.html), section 4: full description

## Samples

- [dexvert samples: glide3DFXTexture](https://sembiance.com/fileFormatSamples/image/glide3DFXTexture/)

## Original software

- TexUS, for DOS, Windows NT, OS/2 and Unix. Its library's [source code](https://github.com/sezero/glide/tree/2f226f0f9225ce8ee83e6a4a7042981e719d19ee/swlibs/texus2) is published, with a notice that calls it proprietary

## Related formats

- [View3DX model](../v/view3dx-3dx.md): a model format whose viewer reads these textures

## Technical specification

From the manual: text lines, then pixels. The lines are `3df v1.0`, comments that begin with `#`, `color format:` with a name such as `rgb565`, `lod range:` with the smallest and largest size, and `aspect ratio:`. The pixels of each size follow. For 16-bit colours, the high byte is first.

## Open questions and notes

Since the layout is published, a reader should be easy to write. Only the compressed colours (`yiq`) need more study.

## Sources

- Date: <https://raw.githubusercontent.com/sezero/glide/2f226f0f9225ce8ee83e6a4a7042981e719d19ee/swlibs/texus2/lib/read.c>
- [dexvert: `src/format/image/glide3DFXTexture.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/glide3DFXTexture.js)
- <https://raw.githubusercontent.com/sezero/glide/2f226f0f9225ce8ee83e6a4a7042981e719d19ee/swlibs/texus2/lib/read.c>
- [dexvert: `src/program/image/texus.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/program/image/texus.js)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (3DFX texture format (v1.x))
- [TexUS manual](https://users.cg.tuwien.ac.at/wimmer/view3dx/TEXUS.html)
