---
id: c64-vic-raw
name: "C64 VIC raw"
also_known_as: []
kinds: ["raster"]
extensions: ["vic"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["vic"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# C64 VIC raw

Pictures for the Commodore 64 that were saved with the extension `.vic`. It stands for several formats, not one.

## How to recognise it

There is no signature. The extension is `.vic`. Only the size tells the kind.

## Versions and variants

RECOIL reads these sizes as the formats on the right.

| Size in bytes | Read as |
|---|---|
| 9,002, 9,003, 9,009 | fine picture, one bit per pixel |
| 10,018 | [Advanced Art Studio](../a/advanced-art-studio.md) |
| 10,241 | [Dolphin Ed](../c/c64-dolphin-ed.md) |
| 10,242 | plain picture with 2 bits per pixel |
| 17,218, 17,409 | [FLI raw screen](../c/c64-fli-raw-screen.md) |
| 17,410 | [Flimatic](../c/c64-flimatic.md) |
| 17,474, 17,665, 17,666 | FLI Graph |
| 18,242, 33,602, 33,603, 33,694 | other pictures with the FLI trick, some with two images |

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | decodes the picture: picks one of the plain decoders by file size |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeVic`

## Samples

- [dexvert samples: vic](https://sembiance.com/fileFormatSamples/image/vic/)

## Original software

- [Advanced Art Studio 1.2b](https://archive.org/details/d64_Advanced_Art_Studio_v1.2b_1987_Rainbird_Software) (Rainbird Software, 1987): a disk image
- [Shape FLImatic 3.7](https://archive.org/details/d64_Shape_FLImatic_v3.7_19xx_Shape) (Shape): a disk image

These programs belong to two of the kinds in the table above. Whether they used the extension `.vic` isn't known.

## Related formats

- [FLI](../f/flexible-line-interpretation.md): the trick that it uses, new colours for each line
- [KoalaPainter](../k/koalapainter.md): the same mode of the computer, without the trick

## Technical specification

From RECOIL's source. There is no layout of its own. Every kind starts with a load address of 2 bytes and is then a copy of the memory that the video chip shows.

## Open questions and notes

- The name of the extension probably comes from the video chip VIC-II. No source was found for that.

## Sources

- Date: no source
- [dexvert: `src/format/image/vic.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/vic.js)
- [recoil: `recoil.fu` line 11414](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11414)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
