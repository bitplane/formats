---
id: apple-atx
name: "ATX texture (Apple iOS)"
also_known_as: ["AAPL texture"]
kinds: ["texture"]
extensions: ["atx"]
mime_types: []
platforms: ["iOS"]
developers: ["Apple"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "documentation", "versions"]
---

# ATX texture (Apple iOS)

Textures that Apple's iOS keeps for itself, for example pictures of the lock screen and small pictures from the camera. Programs for examining phones read them. The pixels are in ASTC blocks.

## How to recognise it

The file starts with the 8 bytes `41 41 50 4C 0D 0A 1A 0A`, `AAPL` and line ends. `HEAD` follows at offset 12.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [iLEAPP](https://github.com/abrignoni/iLEAPP) | program that examines data from iPhones; shows the textures. An AI model wrote part of the code |
| [atx_reader](https://docs.rs/crate/atx_reader/0.1.0) | library in Rust that changes the textures to plain pixels |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`apple_atx.py`](https://github.com/abrignoni/iLEAPP/blob/75032e543526a6be5b0cea66244c8278a09407e7/leapp_functions/parsers/apple_atx.py), iLEAPP
- [atx_reader](https://docs.rs/crate/atx_reader/0.1.0/source/README.md): notes on the layout
- [TrID's list](https://mark0.net/soft-trid-deflist.html)

## Samples

None recorded yet.

## Original software

There is no separate program for these files: iOS writes them itself.

## Related formats

- [ASTC file](../a/astc-file.md): the usual file for the same blocks
- [KTX](../k/ktx.md)

## Technical specification

From iLEAPP and atx_reader. Numbers have 4 bytes and are little-endian. After the first 8 bytes come chunks: length of the data, four letters, data.

| Chunk | Contents |
|---|---|
| `HEAD` | header |
| `FILL` | zeros, to fill up |
| `astc`, `ASTC` | pixels |
| `LZFS` | pixels, packed with LZFSE |

**HEAD**

| Offset | Contents |
|---|---|
| 0 | flags |
| 16 | OpenGL's number for the pixel format; 93B0 (hex) is ASTC with 4×4 pixels |
| 24 | width |
| 28 | height |
| 32 | depth |
| 40 | number of pictures |
| 44 | number of sizes |
| 60 | identifier, 16 bytes |
| 76, 80 | a pair of numbers for the pixel format. 3 and 5, 3 and 1, and 1 and 1 were seen with ASTC 4×4 |

**Pixels.** The data start with a length (4 bytes). Then come ASTC blocks of 16 bytes for 4×4 pixels.

In `LZFS` they are one LZFSE stream. Unpacked, the blocks lie row by row from the top. Width and height are rounded up to a multiple of 4.

In `astc` they are not packed. Width and height are rounded up to a multiple of 128. The picture is cut into squares of 32×32 blocks, row by row. In a square the blocks are in Morton order: the bits of a block's number belong in turn to its column and its row. In some files the lowest bit belongs to the column, in others to the row. Nothing in the file is known that says which. iLEAPP tries both and takes the picture with the smoother joints.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [`apple_atx.py`](https://github.com/abrignoni/iLEAPP/blob/75032e543526a6be5b0cea66244c8278a09407e7/leapp_functions/parsers/apple_atx.py)
- [atx_reader](https://docs.rs/crate/atx_reader/0.1.0/source/README.md)
- [TrID's list](https://mark0.net/soft-trid-deflist.html)
