---
id: descent-pig
name: "PIG and POG textures (Descent)"
also_known_as: ["POG", "PPIG", "DPOG"]
kinds: ["texture", "game graphics, sprite or bitmap font"]
extensions: ["pig", "pog"]
mime_types: []
platforms: ["DOS", "Classic Mac OS"]
developers: ["Parallax Software"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the first game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# PIG and POG textures (Descent)

The pictures of the games Descent (1995) and Descent II (1996): walls, doors, explosions and instruments. A PIG file has a whole set. A POG file replaces some pictures of a set for one level. It came with version 1.2 of Descent II.

## How to recognise it

| File | First bytes |
|---|---|
| PIG of Descent II | `PPIG`, then the version 2 as 4 bytes |
| POG | `DPOG`, then the version 1 as 4 bytes |
| PIG of Descent | no signature |

## Versions and variants

Descent has a single file, `DESCENT.PIG`, which also holds the sounds and, from version 1.4 on, the models. Descent II has a PIG file for each of its six sets, such as `WATER.PIG`.

## What opens it

| Program | What it does |
|---|---|
| [DXX-Rebirth](https://github.com/dxx-rebirth/dxx-rebirth) | newer version of both games; reads all three kinds of file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PIG, POG specs](https://web.archive.org/web/20060104061847/http://www.descent2.com:80/ddn/specs/pig/), Heiko Herrmann, Descent Developer Network (archived copy)
- [`piggy.cpp`](https://github.com/dxx-rebirth/dxx-rebirth/blob/5bdea2b5a41e71a9e5315ed559f1b2021e1c0a98/similar/main/piggy.cpp), DXX-Rebirth: the files
- [`rle.cpp`](https://github.com/dxx-rebirth/dxx-rebirth/blob/5bdea2b5a41e71a9e5315ed559f1b2021e1c0a98/common/2d/rle.cpp), DXX-Rebirth: the packing
- [TrID's list](https://mark0.net/soft-trid-deflist-p.html)

## Samples

None recorded yet.

## Original software

The page of the Descent Developer Network names DTX and DTX2 for replacing textures, and DMB2 for making POG files.

## Related formats

- [Descent font (FNT)](../d/descent-font.md): the fonts of the same games

## Technical specification

From the Descent Developer Network and DXX-Rebirth. Numbers are little-endian.

**PIG of Descent II**

| Size | Contents |
|---|---|
| 4 | `PPIG` |
| 4 | version, 2 |
| 4 | number of pictures |
| 18 each | headers of the pictures |
| | data |

**POG**

| Size | Contents |
|---|---|
| 4 | `DPOG` |
| 4 | version, 1 |
| 4 | number of pictures |
| 2 each | which picture of the PIG file each one replaces. The first in the PIG file is 0 for the document |
| 18 each | headers of the pictures |
| | data |

A new picture must have the same size as the old one.

**PIG of Descent.** From version 1.4 on, the file starts with 4 bytes that give the place of the rest. Before them come the models. In version 1.0 the rest starts at 0. It is:

| Size | Contents |
|---|---|
| 4 | number of pictures |
| 4 | number of sounds. The document says 2 bytes, the reader takes 4 |
| 17 each | headers of the pictures |
| 20 each | headers of the sounds: name (8), length (4), length again (4), place (4) |
| | data |

**Header of a picture**

| Size | Contents |
|---|---|
| 8 | name |
| 1 | bits 0 to 5: number in an animation; bit 6: part of an animation; bit 7, only in Descent: add 256 to the width |
| 1 | width, low 8 bits |
| 1 | height, low 8 bits |
| 1 | only in Descent II: high 4 bits of the width (bits 0 to 3) and of the height (bits 4 to 7) |
| 1 | flags: 1 has clear pixels, 2 has super-transparent pixels, 4 not changed by light, 8 packed, 32 packed with long rows |
| 1 | average colour |
| 4 | place, counted from the end of all headers |

**Pixels** are numbers into a palette of 256 colours, row by row from the top. The palette is in another file. Colour 255 is clear and 254 is super-transparent.

If a picture is packed, its data are:

| Size | Contents |
|---|---|
| 4 | length of all this, with these 4 bytes |
| 1 or 2 per row | packed length of each row. 2 bytes with the flag for long rows |
| | the rows |

In a row, a byte below E0 (hex) is one pixel. From E0 up, the low 5 bits are a count, and the next byte is repeated that often. A count of 0, the byte E0, ends the row.

## Open questions and notes

The document says of Descent II that the places are counted from the first header. DXX-Rebirth counts them from the end of the headers, as in Descent.

## Sources

- Date: [Wikipedia](https://en.wikipedia.org/wiki/Descent_(video_game))
- [PIG, POG specs](https://web.archive.org/web/20060104061847/http://www.descent2.com:80/ddn/specs/pig/)
- [`piggy.cpp`](https://github.com/dxx-rebirth/dxx-rebirth/blob/5bdea2b5a41e71a9e5315ed559f1b2021e1c0a98/similar/main/piggy.cpp)
- [`rle.cpp`](https://github.com/dxx-rebirth/dxx-rebirth/blob/5bdea2b5a41e71a9e5315ed559f1b2021e1c0a98/common/2d/rle.cpp)
- [TrID's list](https://mark0.net/soft-trid-deflist-p.html)
