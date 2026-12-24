---
id: licecap-lcf
name: "LICEcap LCF"
also_known_as: ["LICEcap Format"]
kinds: ["video", "animation"]
extensions: ["lcf"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Cockos"]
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
needs: ["date", "samples"]
---

# LICEcap LCF

Films of a computer screen, made by LICEcap. The program is best known for animated GIFs. Its own format loses nothing, can have more than 256 colours and packs better.

## How to recognise it

The first four bytes are `01 B0 CE 11`, and the next four `10 00 00 00`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [LICEcap](https://www.cockos.com/licecap/) (Windows, macOS) | records the files |
| [REAPER](https://www.reaper.fm/) | plays them and turns them into GIF or other films, as the page of LICEcap says |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- LICEcap: [`lice_lcf.cpp`](https://github.com/justinfrankel/licecap/blob/8e1bfdf5af8a0ae3dfd10df3c48f787ffb92772e/WDL/lice/lice_lcf.cpp) and [`lice_lcf.h`](https://github.com/justinfrankel/licecap/blob/8e1bfdf5af8a0ae3dfd10df3c48f787ffb92772e/WDL/lice/lice_lcf.h), the program's own reader and writer
- [Cockos: LICEcap](https://www.cockos.com/licecap/)

## Samples

None recorded yet.

## Original software

- [LICEcap, with its source](https://www.cockos.com/licecap/) (free software, GPL)

## Related formats

- [GIF](../g/gif.md): the other format that LICEcap writes

## Technical specification

From the source of LICEcap. Numbers have the low byte first.

The file is a row of groups of frames. Each group can be unpacked without the others and begins with 36 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `01 B0 CE 11` |
| 4 | 4 | bits for each pixel, 16 |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | 4 | width of a tile, normally 128 |
| 20 | 4 | height of a tile, normally 16 |
| 24 | 4 | number of frames in the group, 1 to 1,024; normally up to 20 |
| 28 | 4 | packed size |
| 32 | 4 | unpacked size |

Four bytes follow for each frame, with the time in milliseconds since the frame before. Then comes the packed data, a zlib stream.

**Tiles.** The picture is cut into tiles, from the left and from the top. Those at the right and lower edge are smaller if the size does not fit. The unpacked data has all frames of the first tile, then all frames of the second, and so on:

1. the pixels of the tile in the first frame, row by row from the top
2. a byte: in how many of the next frames the tile stays the same
3. the pixels for the frame after those, then again a byte as in 2, until all frames of the group are done

**Pixels.** Two bytes: red in bits 0–4, green in bits 5–10, blue in bits 11–15.

## Open questions and notes

- The reader in LICEcap draws only files with 16 bits.

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
- [`lice_lcf.cpp`](https://github.com/justinfrankel/licecap/blob/8e1bfdf5af8a0ae3dfd10df3c48f787ffb92772e/WDL/lice/lice_lcf.cpp)
- [`lice_lcf.h`](https://github.com/justinfrankel/licecap/blob/8e1bfdf5af8a0ae3dfd10df3c48f787ffb92772e/WDL/lice/lice_lcf.h)
- [Cockos: LICEcap](https://www.cockos.com/licecap/)
