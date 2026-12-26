---
id: klik-and-play-img
name: "Klik & Play picture bank"
also_known_as: ["Klik & Play IMG", "KNP image file"]
kinds: ["raster", "game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["img"]
mime_types: []
platforms: ["Windows"]
developers: ["Clickteam"]
first_released: ">=1994"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "versions"]
---

# Klik & Play picture bank

The file with all pictures of a game made with Klik & Play, a program by Clickteam for making games without writing code. A game has a `.gam` file with its rules and an `.img` file with its pictures. All pictures share one fixed palette of 256 colours.

## How to recognise it

No signature. The first four bytes are the number of pictures, followed by that many pairs of offset and size. An offset must lie after this list and before the end of the file. Many other formats use the ending `.img`.

## Versions and variants

One version is described. Clickteam's later programs, such as The Games Factory and Click & Create, weren't checked.

## What opens it

| Program | What it does |
|---|---|
| [mrcrowbar](https://github.com/moralrecordings/mrcrowbar) (Python library) | reads all pictures of a file |

The author of the forum post below also wrote a script that saves the pictures as PNG.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Reverse-engineering Klik & Play .IMG files](https://www.glorioustrainwrecks.com/node/294) by Jeremy Penner: how it was found out, with notes on odd widths and the palette
- [`knp.bt`](https://www.glorioustrainwrecks.com/files/knp.bt): his layout, as a template for the 010 Editor
- mrcrowbar: [`clickteam.py`](https://github.com/moralrecordings/mrcrowbar/blob/e09f767b137d385ac00928f07214b0f11eac72f0/mrcrowbar/lib/platforms/clickteam.py), with the palette

One more search found no other description.

## Samples

None recorded yet.

## Original software

Klik & Play (Clickteam, 1994, Windows 3.1).

## Related formats

None known.

## Technical specification

All numbers are little-endian.

**File.**

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | number of entries |
| 4 | 8 each | for each entry: offset of the picture from the start of the file, and its size |

An entry with offset 0 is empty.

**Picture.**

| Offset | Size | Content |
|---|---|---|
| 0 | 6 | not known |
| 6 | 2 | number of packed bytes |
| 8 | 2 | not known |
| 10 | 2 | width in pixels |
| 12 | 2 | height in pixels |
| 14 | 10 | not known |
| 24 | | packed pixels |

**Pixels.** One byte for each, row by row. A row always has an even number of pixels: if the width is odd, one more pixel is stored.

**Packing.** Read a byte. If its highest bit is set, the lower 7 bits say how many plain pixels follow. If not, the next byte is one pixel that is repeated that many times.

**Palette.** Always the same 256 colours, stored in `KNPS.DLL` at offset 0x13772, four bytes each: red, green, blue and one more. Colour 0 is clear.

## Open questions and notes

- The packed data can end with a 0 or with a single pixel value without a count. The author of the template wasn't sure why.
- Penner's script also takes a hotspot, the point by which a picture is placed, from each picture. Which of the unknown fields hold it isn't in his template.
- Which pictures belong to which object or animation is in the `.gam` file, not here.

## Sources

- Year of the program: [Wikipedia: Clickteam](https://en.wikipedia.org/wiki/Clickteam)
- [Reverse-engineering Klik & Play .IMG files](https://www.glorioustrainwrecks.com/node/294)
- [`knp.bt`](https://www.glorioustrainwrecks.com/files/knp.bt)
- [`clickteam.py`](https://github.com/moralrecordings/mrcrowbar/blob/e09f767b137d385ac00928f07214b0f11eac72f0/mrcrowbar/lib/platforms/clickteam.py)
