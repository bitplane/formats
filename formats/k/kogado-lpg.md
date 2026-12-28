---
id: kogado-lpg
name: "Kogado Studio LPG picture"
also_known_as: ["LPG"]
kinds: ["raster"]
extensions: ["lpg"]
mime_types: []
platforms: ["Windows"]
developers: ["Kogado Studio"]
first_released: "<=2004"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# Kogado Studio LPG picture

Pictures with 256 colours from the games of the Japanese maker Kogado Studio for Windows. The larger kind has an alpha value for each pixel as well.

## How to recognise it

There is no signature. The first number is 1, the second 24 or 32, the third has all bits set and the fourth is 0, each in four bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [lpg2bmp](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/lpx2bmp.html) | asmodean's program, from December 2006, turned the picture into a BMP; it came with its source |
| [chinesize](https://github.com/regomne/chinesize) | has scripts that turn the 32-bit kind into BMP and back |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageLPG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Hypatia/ImageLPG.cs)
- [asmodean, lpx2bmp](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/lpx2bmp.html): page of the program, with the list of games. The oldest is of March 2004
- [chinesize, `exlpg.py`](https://github.com/regomne/chinesize/blob/0c7be6eed8e1a0c5ab7b25024fc5e21125967c7f/Lpg/PicturePakage/exlpg.py): the 32-bit kind

## Samples

- [Rasetsu 2, trial version](https://archive.org/details/ra-2-demo_20250524): `RA2Demo.zip` has 586 `.lpg` files, such as `ra2_trial/CH/Per/BF01P0.lpg`

## Original software

- [Rasetsu 2, trial version](https://archive.org/details/ra-2-demo_20250524) (Kogado Studio, 2004, Windows), with an update for the full game
- [Rasetsu 2](https://archive.org/details/rasetsu-2.7z) (Windows): the DVD
- [Sequence Palladium 1 to 3](https://archive.org/details/sequence-palladium-1-3) (2004, Windows)
- [Blue Flow](https://archive.org/details/blue-flow-cht) (2005, Windows), in Chinese

None of them was opened for this page.

## Related formats

- [Kogado Studio LPC picture set](../k/kogado-lpc.md): several pictures in one file
- [Kogado LSG picture](../k/kogado-lsg.md)

## Technical specification

All numbers have four bytes, low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | 1 |
| 0x04 | bits per pixel as shown: 24 or 32 |
| 0x08 | all bits set |
| 0x0C | 0 |
| 0x10 | width |
| 0x14 | height |
| 0x18 | size of the pixels |
| 0x1C | palette: 256 colours of blue, green, red and an unused byte |
| 0x41C | pixels |

With 24, a pixel is one byte, the number of its colour. With 32, it is two bytes, the number of its colour and an alpha value. The bottom row comes first. Nothing is packed.

## Open questions and notes

None recorded yet.

## Sources

- [GARbro, `ImageLPG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Hypatia/ImageLPG.cs)
- [asmodean, lpx2bmp](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/lpx2bmp.html)
- [chinesize, `exlpg.py`](https://github.com/regomne/chinesize/blob/0c7be6eed8e1a0c5ab7b25024fc5e21125967c7f/Lpg/PicturePakage/exlpg.py)
