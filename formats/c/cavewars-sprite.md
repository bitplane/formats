---
id: cavewars-sprite
name: "Cavewars sprite"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["spr"]
mime_types: []
platforms: ["DOS"]
developers: ["Broken Arrow Entertainment"]
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: []
---

# Cavewars sprite

Pictures of Cavewars, a strategy game for DOS that is set in caves under the ground. A file can hold more than one picture.

## How to recognise it

The file starts with the text `sprites`. The ending is `.spr`, which many other formats use as well.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Cavewars (DOS, closed) | the game itself |

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/spr-cw.trid.xml), from 33 files

## Samples

In the demo below, in the folders `SPR` and `ANIM`.

## Original software

- [Demo of Cavewars](https://archive.org/details/Cavewars_1020) (1996) at the Internet Archive

Its data files were opened for this page. The game was not run.

## Related formats

- [Cavewars animation and dialog](../c/cavewars-animation.md): animations and dialogs of the same game
- [Cavewars font](../c/cavewars-font.md): its fonts

## Technical specification

Worked out from ten files of the demo, which can be read to the last byte with it. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 7 | `sprites` |
| 7 | 768 | palette, 256 colours of red, green and blue, 0 to 63 |
| 775 | 4 | number of pictures |

Then for each picture:

| Size | Meaning |
|---|---|
| 4 | x, with sign |
| 4 | y, with sign |
| 4 | width |
| 4 | height |
| 4 | size of the pixels that follow |

The pixels are stored row by row as a chain of codes:

| Code | Meaning |
|---|---|
| 17h, n | skip n pixels |
| 0Bh, n | n pixels follow, one byte each |
| 0 | end of the row |

## Open questions and notes

- The demo also has `BLACK.BLK` of 2500 bytes, maybe a block of 50 × 50 pixels without a header

## Sources

- Date: [Demo of Cavewars](https://archive.org/details/Cavewars_1020)
- [Demo of Cavewars](https://archive.org/details/Cavewars_1020), for the files
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/spr-cw.trid.xml)
