---
id: succubus-gh
name: "Succubus GH picture"
also_known_as: ["GHP2", "GHP3"]
kinds: ["raster"]
extensions: ["gh"]
mime_types: []
platforms: ["Windows"]
developers: ["Succubus"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Succubus GH picture

A packed picture with a palette, from games of the Japanese maker Succubus. It stores where the colour changes, as lines that run down through the picture.

## How to recognise it

The file starts with `GHP2` or `GHP3`.

## Versions and variants

| First bytes | Difference |
|---|---|
| `GHP2` | the stream starts with a distance that isn't used |
| `GHP3` | the stream starts with a colour; the header has two more fields |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both versions |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGH.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Succubus/ImageGH.cs)

## Samples

None recorded yet.

## Original software

Not found. Archive.org has nothing under the names of the game and its maker. The maker's site, succubus.co.jp, doesn't answer, and the web archive gave no copy of its start page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | `GHP2` | `GHP3` |
|---|---|---|---|
| 0x00 | 4 | signature | signature |
| 0x04 | 8 | not known | not known |
| 0x0C | 2 | width | width |
| 0x0E | 2 | height | height |
| 0x10 | 2 | number of colours | highest number of colours |
| 0x14 | 4 | place of the palette | not known |
| 0x18 | 4 | number of lines | place of the palette |
| 0x1C | 4 | place of the data | number of colours |
| 0x20 | 4 | | number of lines |
| 0x24 | 4 | | place of the data |

The palette has 3 bytes for each colour: red, green, blue. In `GHP3` its real length is best taken from the space between palette and data, as the number in the header can be rounded up.

The data is a bit stream. Bits come from 4-byte numbers, from the highest bit down. A colour takes as many bits as are needed for the number of colours at 0x10.

The stream describes lines. A line has one colour. It starts at a pixel and goes down one row at a time, moving up to two pixels to the side. Every pixel on a line is a place where the colour changes. After all lines are drawn, go through the picture row by row from the top left, and give each pixel that isn't on a line the colour of the pixel before it. The colour before the first line is 0.

1. `GHP2` only: read a distance and ignore it.
2. Read the colour of the first line, which starts at the top left pixel.
3. Read 2 bits. If they are 3, read a length n: the last step is done n more times. If not, the step is that number x 2, plus one more bit: 0 to 5.
4. Mark the pixel. Steps 0 to 4 go to the next row and move the line by step minus 2 pixels to the right. Step 5 ends the line: read a distance and a colour. The next line starts that many pixels after the start of the line before, counted along the rows.

At the start the last step is 5.

Lengths and distances use one kind of code: a number of 1 bits ended by a 0 bit, which gives the class, then extra bits.

| Class | Extra bits, distance | Distance from | Extra bits, length | Length from |
|---|---|---|---|---|
| 0 | 2 | 1 | 0 | 2 |
| 1 | 4 | 5 | 2 | 3 |
| 2 | 6 | 21 | 4 | 7 |
| 3 | 8 | 85 | 6 | 23 |
| 4 | 12 | 341 | 8 | 87 |
| 5 | 16 | 4,437 | 12 | 343 |
| 6 | 18 | 69,973 | 16 | 4,439 |
| 7 | | | 18 | 69,975 |

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageGH.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Succubus/ImageGH.cs)
