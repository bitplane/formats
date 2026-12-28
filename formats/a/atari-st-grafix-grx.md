---
id: atari-st-grafix-grx
name: "Atari ST Grafix GRX"
also_known_as: ["GRXP"]
kinds: ["raster"]
extensions: ["grx"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: []
first_released: "?1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["grafixGRX"]
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Atari ST Grafix GRX

A picture for the Atari ST and later Atari computers in 2 to 256 colours, from a program that RECOIL calls Grafix.

## How to recognise it

The file starts `GRXP 01 01`, that is, four letters and two bytes with the value 1.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: header GRXP, 1 to 8 planes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeGrx`

## Samples

- [dexvert samples: grafixGRX](https://sembiance.com/fileFormatSamples/image/grafixGRX/)

## Original software

Not found. archive.org was searched for Grafix.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. Numbers are big-endian.

| Offset | Size | Content |
|---|---|---|
| 0 | 6 | `GRXP`, 1, 1 |
| 28 | 2 | 1 if packed, 0 if not |
| 30 | 2 | width |
| 32 | 2 | height |
| 34 | 2 | number of colours: 2, 4, 16 or 256 |
| 36 | | palette: red, green, blue, 2 bytes each, from 0 to 1,000 |
| 1,574 | 4 | size of the unpacked picture |
| 1,578 | 4 | size of the first packed half |
| 1,582 | 4 | size of the second packed half |
| 1,586 | | the picture, in bit planes |

Rows go from top to bottom. In each group of 16 pixels, there is one 2-byte word for each bit plane, the lowest first. Rows are filled up to 16 pixels.

The palette has the order of the Atari's VDI, not that of the pixels. With 16 colours, entries 0 to 15 belong to the pixel values 0, 15, 1, 2, 4, 6, 3, 5, 7, 8, 9, 10, 12, 14, 11, 13. With 4 colours it is 0, 3, 1, 2. With 256, the first 16 are as above but entry 1 belongs to value 255, and entry 255 to value 15.

A packed picture is packed in two halves of the same unpacked size, each on its own, with LZW. Codes start with 9 bits, the lowest bit first. Code 256 makes the codes 10 bits wide; they don't get wider by themselves. Code 257 clears the table and goes back to 9 bits. The first free code is 258, and the table ends at 1,023.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 13387](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L13387)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeGrx`
