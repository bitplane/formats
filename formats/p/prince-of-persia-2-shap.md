---
id: prince-of-persia-2-shap
name: "Prince of Persia 2 SHAP picture (Macintosh)"
also_known_as: ["SHAP"]
kinds: ["game graphics, sprite or bitmap font", "raster"]
extensions: ["rsrc"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples", "documentation"]
---

# Prince of Persia 2 SHAP picture (Macintosh)

Pictures of the Macintosh version of Prince of Persia 2. A picture can be packed in up to three ways, one over the other. The [MS-DOS games](../p/prince-of-persia-graphics.md) use one of the same packings.

## How to recognise it

A resource of the type `SHAP`. There is no signature. The first 16-bit number tells the kind: its upper half is 90 (hex) for black and white, B0 for 256 colours.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| resource_dasm | tools for Macintosh resources (C++); `render_sprite` with `--SHAP` saves a picture. It needs a colour table (`ctbl`) from the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [resource_dasm, `PrinceOfPersia2-SHAP.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/PrinceOfPersia2-SHAP.cc): the decoder

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Prince of Persia pictures (DAT)](../p/prince-of-persia-graphics.md): the pictures of the MS-DOS versions
- [Presage SHPD picture sets (Macintosh)](../p/presage-shpd.md): the pictures of the first game on the Macintosh

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | flags |
| 2 | 2 | bytes per row |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 4 | unknown |
| 12 | | pixels |

| Flag (hex) | Meaning |
|---|---|
| 0010 | mirror from left to right |
| 0020 | mirror from top to bottom |
| 0100 | rows are packed with runs, each on its own |
| 0200 | the data is packed with runs |
| 0400 | the data is packed with LZSS |
| 9000 | black and white |
| A000 | 4 bits per pixel, a guess of the decoder's author |
| B000 | 8 bits per pixel |

Unpack in the order 0400, 0200, 0100. Pixels with 8 bits are numbers in a colour table that is stored elsewhere. Colour 0 is clear.

**LZSS.** A 32-bit unpacked size that also counts the 12 bytes of the header, then control bytes. Their bits, lowest first, tell what the next eight items are. 1 is one byte to copy as it is. 0 is a 16-bit number: the upper 6 bits + 3 are the length, the lower 10 bits a position in a window of 1,024 bytes. The window starts with zeros, and the first byte is written to position 3BE (hex).

**Runs over all data.** Control byte n from 80 (hex) on: write the next byte (n − 80) + 3 times. Below: copy the next n bytes.

**Runs by row.** Each row starts with the 16-bit size of its packed data. Control byte n from 80 on: write the next byte (n − 80) + 1 times. Below: copy the next n + 1 bytes.

## Open questions and notes

- The decoder names the two mirror flags but doesn't apply them.
- The MS-DOS version came out in 1993. The year of the Macintosh version isn't checked.

## Sources

- Date: no source
- [Wikipedia, Prince of Persia 2](https://en.wikipedia.org/wiki/Prince_of_Persia_2:_The_Shadow_and_the_Flame): 1993 for MS-DOS
- [resource_dasm, `README.md`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/README.md): resource type and colour table
- [resource_dasm, `PrinceOfPersia2-SHAP.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/PrinceOfPersia2-SHAP.cc)
