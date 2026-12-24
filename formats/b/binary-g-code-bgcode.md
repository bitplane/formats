---
id: binary-g-code-bgcode
name: "Binary G-code (BGCODE)"
also_known_as: ["BGCODE", "binarized G-code"]
kinds: ["3D model or scene"]
extensions: ["bgcode"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Prusa Research"]
first_released: "2023"
date_basis: "the description was added to the library in September 2023, https://github.com/prusa3d/libbgcode"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Binary G-code (BGCODE)

A smaller, faster form of [G-code](../g/g-code-3d-printing.md) for 3D printers by Prusa Research. The file is cut into blocks: facts for the printer, small pictures of the model, the settings of the slicer and the commands themselves. Each block may be compressed and has its own check value.

## How to recognise it

- The text `GCDE` at 0, then the version 1 (32 bits, little-endian) and the kind of check value, 0 or 1 (16 bits).

## Versions and variants

Only version 1 is described.

## What opens it

| Program | What it does |
|---|---|
| [libbgcode](https://github.com/prusa3d/libbgcode) | library and converter by the maker |
| [binarygcode](https://github.com/jamesgopsill/binarygcode) | independent library and converter in Rust |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Specifications](https://github.com/prusa3d/libbgcode/blob/d7353765dfc4b74d2503e4c86f081b5429ecec8b/doc/specifications.md), by the maker.
- [core.cpp](https://github.com/prusa3d/libbgcode/blob/d7353765dfc4b74d2503e4c86f081b5429ecec8b/src/LibBGCode/core/core.cpp) and [meatpack.cpp](https://github.com/prusa3d/libbgcode/blob/d7353765dfc4b74d2503e4c86f081b5429ecec8b/src/LibBGCode/binarize/meatpack.cpp) in libbgcode.
- [deserialiser.rs](https://github.com/jamesgopsill/binarygcode/blob/ab5a83fd3f23f258acb2a219a42f06f2af020c5d/src/components/deserialiser.rs) in binarygcode: a second reader, written after the same description.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [G-code (3D printing)](../g/g-code-3d-printing.md)
- [MakerBot S3G and X3G toolpath](../m/makerbot-s3g-x3g.md): another binary form, by MakerBot.

## Technical specification

All numbers are little-endian.

### Header

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `GCDE` |
| 4 | 4 | version, 1 |
| 8 | 2 | check values: 0 = none, 1 = CRC-32 |

### Order of the blocks

1. facts about the file (may be missing)
2. facts for the printer
3. pictures (may be missing)
4. facts about the print
5. settings of the slicer
6. G-code, as many blocks as needed

### A block

| Size | Meaning |
|---|---|
| 2 | kind: 0 file, 1 G-code, 2 slicer, 3 printer, 4 print, 5 picture |
| 2 | compression: 0 none, 1 Deflate, 2 Heatshrink with window 11 and lookahead 4, 3 Heatshrink with window 12 and lookahead 4 |
| 4 | size of the data when unpacked |
| 4 | size of the data as stored; **missing** if the compression is 0 |
| 2 or 6 | parameters: 6 bytes for a picture, else 2 |
| … | data |
| 4 | CRC-32 of all bytes of the block before it, including its header; missing if the file has no check values |

| Kind | Parameters |
|---|---|
| picture | format (0 PNG, 1 JPEG, 2 QOI), width, height; 16 bits each |
| G-code | encoding: 0 plain text, 1 MeatPack, 2 MeatPack that keeps lines with comments |
| the others | encoding: 0, lines of the form name = value |

### MeatPack

Two characters go into one byte, the first into the low four bits:

| Value | Character |
|---|---|
| 0 to 9 | `0` to `9` |
| 10 | `.` |
| 11 | space, or `E` in the mode without spaces |
| 12 | line feed |
| 13 | `G` |
| 14 | `X` |
| 15 | the character follows as a full byte |

If both halves are 15, the two characters follow in order. If one half is 15, the packed byte comes first and the full character after it, also when the full one is the first of the two.

The bytes FF FF and a third byte are a command: 251 packing on, 250 off, 249 back to the start, 247 the mode without spaces on, 246 off. In that mode the maker's writer removes the spaces only from lines with `G0` to `G3`, because only there a reader can put them back safely.

## Open questions and notes

- The specification doesn't say what the CRC-32 covers. Both libraries take it over the header, the parameters and the data of the block.
- Heatshrink is an open compression library for small devices. Its bit stream is not described here.

## Sources

- [Specifications](https://github.com/prusa3d/libbgcode/blob/d7353765dfc4b74d2503e4c86f081b5429ecec8b/doc/specifications.md)
- [core.cpp](https://github.com/prusa3d/libbgcode/blob/d7353765dfc4b74d2503e4c86f081b5429ecec8b/src/LibBGCode/core/core.cpp)
- [meatpack.cpp](https://github.com/prusa3d/libbgcode/blob/d7353765dfc4b74d2503e4c86f081b5429ecec8b/src/LibBGCode/binarize/meatpack.cpp)
- [deserialiser.rs](https://github.com/jamesgopsill/binarygcode/blob/ab5a83fd3f23f258acb2a219a42f06f2af020c5d/src/components/deserialiser.rs)
