---
id: imagine-texture
name: "Imagine texture (Amiga)"
also_known_as: []
kinds: ["texture"]
extensions: ["itx"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["imagineTexture"]
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "original software", "reverse engineering"]
---

# Imagine texture (Amiga)

No description yet.

## How to recognise it

Names other tools give it: `Imagine for DOS Texture`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/Imagine_(3D_modeling_software)>

## Samples

- [dexvert samples: imagineTexture](https://sembiance.com/fileFormatSamples/image/imagineTexture/)

## Original software

- Where: not established
- Best starting point available: only sample files
- Remark: textures are loadable program modules, so this may not be an image format; only the DOS version of Imagine was found (WinWorld)

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- textures for Imagine are loadable renderer modules (programs), so this may not be an image format at all
- Texture Studio's manual says it loads "texture modules in Imagine3 format"
- a texture procedure's settings, going by the format's use
- whether the file holds any picture was not established

## Sources

- Date: <https://en.wikipedia.org/wiki/Imagine_(3D_modeling_software)>
- [dexvert: `src/format/image/imagineTexture.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/imagineTexture.js)
- <https://discmaster.textfiles.com/view/1310/Network> CD - Volume 2.iso/programs/graphics/texturestudio/docs/texturestudio.txt
