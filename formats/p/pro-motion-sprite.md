---
id: pro-motion-sprite
name: "Pro Motion sprite"
also_known_as: ["SPR"]
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["spr"]
mime_types: []
platforms: ["Windows"]
developers: ["Cosmigo"]
first_released: "<=1998"
date_basis: "sourced limit: the year of the manual of version 4"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# Pro Motion sprite

A plain animation format of Pro Motion, a program for drawing pixel art. Every picture is stored whole and unpacked, with a palette of its own, so that other programs can read it with little effort.

## How to recognise it

The first three letters are `SPR`. Other formats use the same ending and some begin with the same letters.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Pro Motion | Loads and saves it |

No other program was found in a short search for repositories.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Technical Information](https://www.cosmigo.com/promotion/docs/onlinehelp/technicalInfos.htm) in the documentation of Pro Motion
- [Manual of Pro Motion 4](https://archive.org/details/ETC3209) (1998), scanned; pages 76 to 78 describe the format

## Samples

None recorded yet.

## Original software

- [Pro Motion 4.0.1](https://archive.org/details/pm401ed_zip) (1999) for Windows
- [Pro Motion 4.2](https://archive.org/details/pm42fd_zip) (June 2000), demo version for Windows
- [Pro Motion today](https://www.cosmigo.com/pixel_animation_software/downloads), the maker's page, with a free edition

## Related formats

- [Pro Motion project](../p/pro-motion-project.md)
- [Pro Motion tile map](../p/pro-motion-tile-map.md)
- [FLI / FLC (Autodesk Animator)](../f/fli-flc.md)

## Technical specification

Two-byte numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `SPR` |
| 3 | 2 | Number of pictures |
| 5 | 2 | Width in pixels |
| 7 | 2 | Height in pixels |

From offset 9 each picture follows with these parts:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | Time to show it, in milliseconds |
| 2 | 768 | 256 colours of red, green and blue |
| 770 | width × height | One byte per pixel |

After the last picture there can be the letters `TRANSP` and one byte with the number of the transparent colour.

## Open questions and notes

- The maker's page doesn't say in which order the rows come or what range the colour values have.

## Sources

- Date: [manual of Pro Motion 4](https://archive.org/details/ETC3209), copyright 1998
- [Technical Information](https://www.cosmigo.com/promotion/docs/onlinehelp/technicalInfos.htm)
