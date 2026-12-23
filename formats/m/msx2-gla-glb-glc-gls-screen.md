---
id: msx2-gla-glb-glc-gls-screen
name: "MSX2+ GLA / GLB / GLC / GLS screen"
also_known_as: []
kinds: ["raster"]
extensions: ["gla", "glb", "glc", "gls", "sha", "shb", "shc"]
mime_types: []
platforms: ["MSX2+"]
developers: []
first_released: "~1989"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["glc", "gls"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "original software"]
---

# MSX2+ GLA / GLB / GLC / GLS screen

Pieces of pictures from MSX2+ computers, of any size, with up to 19,268 colours. Which program made them first was not found.

## How to recognise it

There is no signature. The first four bytes are the width and the height, and the length of the file is width × height + 4.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes all the kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. RECOIL's source is the only description.

## Samples

- [dexvert samples: glc](https://sembiance.com/fileFormatSamples/image/glc/)
- [dexvert samples: gls](https://sembiance.com/fileFormatSamples/image/gls/)

## Original software

None recorded yet.

## Related formats

- [MSX2 GL / SH](../m/msx2-gl-sh-raw.md): the same layout with the colours of the MSX2
- [MSX2+ Screen 10 / 12](../m/msx2-screen-10-12.md): whole screens with the same colours

## Technical specification

From RECOIL's source. Little-endian: two bytes for the width, two for the height, then one byte per pixel. Four pixels in a row share their colour ("YJK") and differ in brightness.

`.gla`, `.glb`, `.sha` and `.shb` files are for screen 10, where single pixels can have one of 16 colours instead. These colours may be in a file with the same name and `.pla`. The others are for screen 12.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 8220](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8220)
