---
id: changefsi-p15
name: "ChangeFSI packed portable bitmap (P15)"
also_known_as: ["P15"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["RISC OS"]
developers: ["Acorn Computers"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples"]
---

# ChangeFSI packed portable bitmap (P15)

A smaller relative of the [portable pixmap](../p/pbm-pgm-ppm.md) that Acorn's picture converter ChangeFSI reads and writes. A pixel takes two bytes and not three.

## How to recognise it

The file starts with `P15`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ChangeFSI (Acorn) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): the mark and the pixels

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PBM / PGM / PPM (Netpbm)](../p/pbm-pgm-ppm.md): the formats it was made from
- [Acorn Sprite](../a/acorn-sprite.md): the usual picture format of RISC OS

## Technical specification

The header is text like that of the other portable formats: the mark, the width, the height and the highest value, with spaces or line ends between them. Then comes a 16-bit number for each pixel, low byte first. Red has the lowest 5 bits (0–4), green bits 5–9 and blue bits 10–14.

## Open questions and notes

- The document says "little endian RGB order"; red in the lowest bits is the reading taken here, which is also the order of RISC OS sprites with 16 bits per pixel.
- What the highest value in the header is (31 or 255) isn't said.

## Sources

- Date: no source
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
