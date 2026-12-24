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

None recorded yet.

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

The data is a bit stream, read from the lowest bit of each byte. The top row comes first.

All codes have different lengths and are looked up in tables that are part of the program, not of the file. The next 13 bits give a control value. If it is the escape value, a second table gives the real one (with 11 bits in the older kind).

Each pixel is made from a pixel that is already there. A list holds eleven places, as steps to the right and up:

| Number | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Right | -1 | 0 | 1 | -1 | 2 | -2 | -2 | 0 | 1 | -1 | -3 |
| Up | 0 | 1 | 1 | 1 | 1 | 1 | 0 | 2 | 2 | 2 | 0 |

A position code picks a place from the list. After use, a place other than the first changes places with the one before it, so places that are used often move to the front. Pixels above the picture count as 0, with an alpha of 0xFF.

- Control value of 0xD8 or more: copy that value minus 0xD6 pixels from the chosen place.
- Smaller values: one pixel. The value stands for one of 216 combinations, 6 for each of blue, green and red: value = blue + 6 x green + 36 x red. The six stand for "a code with the difference follows", -2, -1, 0, 1 and 2. The difference is taken away from the chosen pixel. Extra codes follow in the order red, green, blue. In a 32-bit picture the table also says whether alpha changes.

## Open questions and notes

- The code tables are long; the program's own are kept as files beside GARbro's source.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageI.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ScrPlayer/ImageI.cs)
- [GARbro, `ImageIMG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ScrPlayer/ImageIMG.cs)
