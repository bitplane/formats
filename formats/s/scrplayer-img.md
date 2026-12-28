---
id: scrplayer-img
name: "ScrPlayer picture"
also_known_as: ["IMG2", "I picture"]
kinds: ["raster"]
extensions: ["i", "img"]
mime_types: []
platforms: ["Windows"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# ScrPlayer picture

A packed picture of the Japanese visual novel engine that GARbro calls ScrPlayer. There are an older and a newer kind, which work in the same way with other code tables.

## How to recognise it

The file starts with `IMG2` (newer) or `IMG ` with a space (older).

## Versions and variants

| First bytes | Data starts at | Difference |
|---|---|---|
| `IMG ` | 0x18 | position codes of up to 5 bits; escape value 0xEF |
| `IMG2` | 0x20 | position codes of up to 6 bits; escape value 0xB8; the ending is `.i` |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageI.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ScrPlayer/ImageI.cs): the newer kind
- [GARbro, `ImageIMG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ScrPlayer/ImageIMG.cs): the older kind, with the bit reader and the colour tables that both use

## Samples

None recorded yet.

## Original software

Not found. GARbro's list of games names Fortune Cookie, Rasetsu no Koku and Stray Sheep. archive.org was searched by title and has none of them.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `IMG ` or `IMG2` |
| 0x04 | 8 | not known |
| 0x0C | 2 | width |
| 0x0E | 2 | height |
| 0x10 | 2 | bits per pixel: 24 or 32 |
| 0x12 | | not known, up to the data |

The data is a bit stream. The newer kind reads each byte from its lowest bit, the older kind from its highest. The top row comes first.

All codes have different lengths and are looked up in tables that are part of the program, not of the file. To read a code, the next bits are taken as a number, the first bit read being the lowest one. This number is the place in the table. An entry has two bytes: the length of the code, which says how many bits are used up, and the value.

The first 13 bits give a control value. If it is the escape value, a second code follows (13 bits in the newer kind, 11 in the older), and its value is added to the escape value.

Each pixel is made from a pixel that is already there. A list holds eleven places, as steps to the right and up:

| Number | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Right | -1 | 0 | 1 | -1 | 2 | -2 | -2 | 0 | 1 | -1 | -3 |
| Up | 0 | 1 | 1 | 1 | 1 | 1 | 0 | 2 | 2 | 2 | 0 |

A position code picks a place from the list. It comes after the control value in every case, also before a run. With 24 bits it is looked up with 6 bits (newer kind) or 5 (older). With 32 bits it has a table of its own (9 bits in the newer kind, 13 in the older), whose value *v* also says what happens to alpha: *v* mod 11 is the place, and *v* div 11 is the number of the alpha change, see below. After use, a place other than the first changes places with the one before it, so places that are used often move to the front. Pixels above the picture count as 0, with an alpha of 0xFF.

- Control value of 0xD8 or more: copy that value minus 0xD6 pixels from the chosen place.
- Smaller values: one pixel. The value stands for one of 216 combinations, 6 for each of blue, green and red: value = blue + 6 x green + 36 x red. The six stand for "a code with the difference follows", -2, -1, 0, 1 and 2. The difference is taken away from the chosen pixel. Extra codes follow in the order red, green, blue, and then alpha.
- Alpha, only with 32 bits and with a single pixel: in the newer kind, the number 0 means no change and 1 that a code with the difference follows. In the older kind the numbers 0 to 5 mean 0, a code follows, -1, 1, -2 and 2. The difference is taken away here too.

A code for a difference is looked up with 10 bits in the newer kind; at the escape value 0x41 a second code of 10 bits is added. In the older kind it is 8 bits, the escape value 0x2B and 13 bits. The result, from 0, stands for the difference 3, -3, 4, -4, 5, -5 and so on. For alpha in the newer kind it stands for 1, -1, 2, -2 and so on.

## Open questions and notes

- The code tables are long; the program's own are kept as files beside GARbro's source.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageI.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ScrPlayer/ImageI.cs)
- [GARbro, `ImageIMG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ScrPlayer/ImageIMG.cs)
