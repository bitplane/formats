---
id: msx2-gl-sh
name: "MSX2 GL / SH"
also_known_as: ["MSX2+ GLA / GLB / GLC / GLS screen"]
kinds: ["raster"]
extensions: ["gl5", "gl6", "gl7", "gl8", "sh5", "sh6", "sh7", "sh8", "gla", "glb", "glc", "gls", "sha", "shb", "shc"]
mime_types: []
platforms: ["MSX2", "MSX2+"]
developers: []
first_released: "~1985"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["glc", "gls"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples", "original software"]
---

# MSX2 GL / SH

Pieces of pictures from MSX2 computers, of any size. The number in the extension is the screen mode. Which program made them first was not found.

## How to recognise it

There is no signature. The first four bytes are the width and the height, and the length of the file fits them.

## Versions and variants

### MSX2+ kinds (`.gla`, `.glb`, `.glc`, `.gls`)

Pieces of pictures from MSX2+ computers, of any size, with up to 19,268 colours. Which program made them first was not found.

How to recognise it: There is no signature. The first four bytes are the width and the height, and the length of the file is width × height + 4.

Date: ~1989 (unsourced estimate).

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

- [MSX BASIC graphics](../m/msx-basic-graphics.md): whole screens

## Technical specification

From RECOIL's source. Little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | | pixels, without gaps between the rows |

| Kind | Pixels |
|---|---|
| 5, 7 | four bits; the colours are in a file with the same name and `.pl5` or `.pl7` |
| 6 | two bits |
| 8 | eight bits: three for green, three for red, two for blue |

### MSX2+ kinds (`.gla`, `.glb`, `.glc`, `.gls`)

From RECOIL's source. Little-endian: two bytes for the width, two for the height, then one byte per pixel. Four pixels in a row share their colour ("YJK") and differ in brightness.

`.gla`, `.glb`, `.sha` and `.shb` files are for screen 10, where single pixels can have one of 16 colours instead. These colours may be in a file with the same name and `.pla`. The others are for screen 12.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 8018](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8018)
- [recoil: `recoil.fu` line 8220](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8220)
