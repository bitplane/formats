---
id: pro-pixel-image
name: "Pro Pixel image"
also_known_as: []
kinds: ["raster"]
extensions: ["ppg"]
mime_types: []
platforms: ["Windows"]
developers: ["Idigicon"]
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["proPixelImageBitmap"]
opened_by: "original software"
status: researched
needs: ["versions", "specification", "samples", "reverse engineering", "documentation"]
---

# Pro Pixel image

The picture format of Pro Pixel 2D, a drawing program for Windows sold by Idigicon in 2000.

## How to recognise it

Begins `PPG` and a zero byte (TrID, from 3 files).

## Versions and variants

None recorded. TrID lists three more kinds of file: palettes (`.ppp`, `SPalS`), palette banks (`.pp2p`, `SPalF`) and a "demo image" (`.pp2d`).

## What opens it

No open reader for the full picture was found.

## Documentation

None found.

## Samples

- TrID's definition was made from 3 files

## Original software

- Pro Pixel 2D (2000); Windows 32-bit; full program
- Pro Pixel 2D disc and a 1.70 upgrade on archive.org
- [Zennox Digital Imaging Pack 2](https://archive.org/details/zennox-digital-imaging-pack-2) (2006), a disc of several programs; its description names Pro Pixel

None of them was opened for this page.

## Related formats

- [Pro Pixel 2D palette](../p/pro-pixel-palette.md): from the same program
- [Pro Pixel demo image](../p/pro-pixel-demo-image.md): from the same program

## Technical specification

Not known.

## Open questions and notes

- begins with "PPG" and a zero byte
- the palettes are separate files (SPalS, SPalF)

## Sources

- Date: <https://archive.org/details/pro-pixel-2-d>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Pro Pixel Image bitmap)
- <https://archive.org/details/pro-pixel-2-d>
