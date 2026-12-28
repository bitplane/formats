---
id: zwift-tgax
name: "TGAX and ZTX textures (Zwift)"
also_known_as: ["ZTX"]
kinds: ["texture"]
extensions: ["tgax", "ztx"]
mime_types: []
platforms: ["Windows", "macOS", "iOS", "Android", "Apple TV"]
developers: ["Zwift"]
first_released: ">=2014"
date_basis: "sourced limit: the year in which the company was founded"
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

# TGAX and ZTX textures (Zwift)

Textures in Zwift, a program for cycling at home. A TGAX file has the header of a [TGA](../t/tga.md) picture, but its pixels are in DXT blocks. ZTX is the same, packed with zlib.

## How to recognise it

ZTX files start with `ZHR` and the byte 1. TGAX files have no signature.

## Versions and variants

None recorded.

Zwift keeps its files together in archives with the ending `.wad`. The ones that come with the program are packed.

## What opens it

| Program | What it does |
|---|---|
| [tgax.cpp](https://github.com/ursoft/zwift-offline/blob/35086211e8ecff52fe25c7546d7cfcd1c3588521/scripts/textures/tgax/tgax.cpp) | changes both kinds to DDS; made for zwift-offline, a server for the game |
| [zwf](https://github.com/h4l/zwf/blob/990e89f29ad49c2a090ca241e9d71c0b7ac7c884/README.md) (Python) | lists and extracts the files in a `.wad`, if it isn't packed |
| [zwift-utils](https://gitlab.com/r3dey3/zwift-utils) | unpacks and extracts `.wad` files, as zwf's page says; not checked |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`tgax.cpp`](https://github.com/ursoft/zwift-offline/blob/35086211e8ecff52fe25c7546d7cfcd1c3588521/scripts/textures/tgax/tgax.cpp) and [`tgax.h`](https://github.com/ursoft/zwift-offline/blob/35086211e8ecff52fe25c7546d7cfcd1c3588521/scripts/textures/tgax/tgax.h), zwift-offline
- [Edit ZTX](https://forums.zwift.com/t/edit-ztx-zwift-graphic-files/13933), Zwift's forum
- [zwf, README](https://github.com/h4l/zwf/blob/990e89f29ad49c2a090ca241e9d71c0b7ac7c884/README.md) and [`zwf.py`](https://github.com/h4l/zwf/blob/990e89f29ad49c2a090ca241e9d71c0b7ac7c884/zwf.py): the `.wad` archives

## Samples

None recorded yet.

## Original software

- [Zwift](https://www.zwift.com/download), the current program for all its platforms

## Related formats

- [TGA](../t/tga.md): the header comes from this format
- [DirectDraw Surface](../d/directdraw-surface.md): has the same blocks

## Technical specification

From tgax.cpp. Numbers are little-endian.

**ZTX**

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | `ZHR` and the byte 1 |
| 4 | 8 | length of the TGAX file |
| 12 | 4 | not used by the reader |
| 16 | | zlib stream with the TGAX file |

**TGAX**

| Offset | Size | Contents |
|---|---|---|
| 0 | 12 | the first bytes of a TGA header; the byte at 2 is 2 |
| 12 | 2 | width |
| 14 | 2 | height |
| 16 | 2 | kind: 18 (hex) for DXT1, anything else for DXT5 |
| 18 | | the pixels |

All sizes of the picture follow each other, the largest first. Each is half as wide and high as the one before. Halve the width until it is 4 or less; the number of steps is the number of sizes. DXT1 has 8 bytes for 4×4 pixels, DXT5 has 16.

**WAD archive, not packed.** From zwf. Numbers have 4 bytes.

| Part | Contents |
|---|---|
| 256 bytes | header: begins with `ZWF!`; at 248 the size of all that follows |
| 8,192 bytes | list of files, 8 bytes each: a pointer, a byte that says whether the entry is used, and 3 filler bytes |
| for each file | 192 bytes, then the data. The path is at 4, ends with a zero byte and takes up to 96 bytes. The size is at 104. |

The pointers are places in memory, not in the file. The smallest one belongs to the first file after the list, so the others can be worked out from it.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia](https://en.wikipedia.org/wiki/Zwift)
- [`tgax.cpp`](https://github.com/ursoft/zwift-offline/blob/35086211e8ecff52fe25c7546d7cfcd1c3588521/scripts/textures/tgax/tgax.cpp)
- [`tgax.h`](https://github.com/ursoft/zwift-offline/blob/35086211e8ecff52fe25c7546d7cfcd1c3588521/scripts/textures/tgax/tgax.h)
- [Edit ZTX](https://forums.zwift.com/t/edit-ztx-zwift-graphic-files/13933)
- [zwf, README](https://github.com/h4l/zwf/blob/990e89f29ad49c2a090ca241e9d71c0b7ac7c884/README.md) and [`zwf.py`](https://github.com/h4l/zwf/blob/990e89f29ad49c2a090ca241e9d71c0b7ac7c884/zwf.py)
