---
id: kogado-lpc
name: "Kogado Studio LPC picture set"
also_known_as: ["LPC"]
kinds: ["raster"]
extensions: ["lpc"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Kogado Studio LPC picture set

Several pictures with one palette in one file, from the games of the Japanese maker Kogado Studio for Windows. asmodean calls them composite pictures, GARbro multi-frame pictures.

## How to recognise it

There is no signature. The second number of four bytes is the count of pictures and the fourth is the depth, 24 or 32.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [lpc2bmp](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/lpx2bmp.html) | asmodean's program, from December 2006, turned each picture into a BMP; it came with its source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [asmodean, lpx2bmp](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/lpx2bmp.html): page of the program, with the list of games. The oldest is of March 2004
- [GARbro, `ArcLPC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Hypatia/ArcLPC.cs): only a start; it reads the count and no picture

## Samples

None recorded yet.

## Original software

- [Rasetsu 2, trial version](https://archive.org/details/ra-2-demo_20250524) (Kogado Studio, 2004, Windows), with an update for the full game
- [Rasetsu 2](https://archive.org/details/rasetsu-2.7z) (Windows): the DVD
- [Sequence Palladium 1 to 3](https://archive.org/details/sequence-palladium-1-3) (2004, Windows)
- [Blue Flow](https://archive.org/details/blue-flow-cht) (2005, Windows), in Chinese

The trial version has no `.lpc` file in its list. Whether the others have one isn't known. The web archive's list of kogado.com shows only updates and early trial versions. None of them was opened for this page.

## Related formats

- [Kogado Studio LPG picture](../k/kogado-lpg.md): a single picture

## Technical specification

All numbers have four bytes, low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | meaning not known |
| 0x04 | count of pictures |
| 0x08 | a size; the program doesn't use it |
| 0x0C | bits per pixel as shown: 32 = with alpha |
| 0x10 | meaning not known |
| 0x14 | palette: 256 colours of blue, green, red and an unused byte |
| 0x414 | 384 places, one for each picture, counted from 0xA14 |
| 0xA14 | pictures |

Each picture starts with its width, its height and its packed size. Then follow the packed pixels, top row first. A pixel has the number of its colour and, with 32 bits, an alpha value.

**Packing.** A byte of 0 is followed by a count of pixels to skip; they stay 0. Any other byte is a pixel. With 24 it is the number of the colour. With 32 it is the alpha value, from 1 to 255, and the next byte is the number of the colour. (A comment in lpc2bmp calls the second byte alpha, but the program uses it as the colour.)

## Open questions and notes

None recorded yet.

## Sources

- [asmodean, lpx2bmp](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/lpx2bmp.html)
- [GARbro, `ArcLPC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Hypatia/ArcLPC.cs)
