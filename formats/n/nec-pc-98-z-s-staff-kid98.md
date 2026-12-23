---
id: nec-pc-98-z-s-staff-kid98
name: "NEC PC-98 Z's Staff Kid98 (ZIM)"
also_known_as: ["ZIM"]
kinds: ["raster"]
extensions: ["zim"]
mime_types: []
platforms: ["NEC PC-98"]
developers: []
first_released: "~1987"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zim"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "documentation"]
---

# NEC PC-98 Z's Staff Kid98 (ZIM)

Pictures from Z's Staff Kid98, a paint program for NEC's PC-98 computers. They have 16 colours and are packed.

## How to recognise it

Begins with the text `FORMAT-A`. The extension is `.zim`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: header FORMAT-A, packed 16 colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. RECOIL's source is the only description.

## Samples

- [dexvert samples: zim](https://sembiance.com/fileFormatSamples/image/zim/)

## Original software

Not looked for beyond a search by title. RECOIL's list names the program only.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. The header is 512 bytes, and the number at byte 506 says how many 2-byte words follow it before the picture. The picture has its own short header with the width and height, each written as one less. A palette of 16 colours may follow, with 4 bytes for each colour in the order blue, red, green and one byte not used. Without it, RECOIL uses standard colours.

The pixels come in blocks of up to 512 bytes. Three layers of flag bits say which bytes are zero, so that only the others are stored.

## Open questions and notes

- The way of packing is only outlined above. Besides the flag bits, each byte is combined with bytes before it (exclusive or). RECOIL's source has the details.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 9807](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9807)
