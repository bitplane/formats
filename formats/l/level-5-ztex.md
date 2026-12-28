---
id: level-5-ztex
name: "ZTEX texture (Fantasy Life)"
also_known_as: []
kinds: ["texture"]
extensions: ["ztex"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Level-5"]
first_released: "<=2012"
date_basis: "sourced limit: the year of the game"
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

# ZTEX texture (Fantasy Life)

The textures of the game Fantasy Life on the Nintendo 3DS. A file holds one or more named pictures with mipmaps.

## How to recognise it

Begins with the text `ztex`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/N3DS/Image/Ztex.cs) (Windows, Linux, macOS) | shows, exports and replaces the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Ztex.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/N3DS/Image/Ztex.cs) and [`ZtexSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/N3DS/Image/ZtexSupport.cs): the only reader found

## Samples

None recorded yet.

## Original software

- [Fantasy Life (USA)](https://archive.org/details/fantasy-life-usa) (Level-5, Nintendo 3DS)
- [Fantasy Life](https://archive.org/details/fantasy-life) (Nintendo 3DS): another copy

None of them was opened for this page.

## Related formats

- [AIF texture (Little Battlers Experience)](../l/level-5-aif.md): another texture by the same maker for the console

## Technical specification

Numbers have the low byte first. The header is `ztex`, the number of pictures (2 bytes) and flags (2 bytes):

- 1: before each entry stand 4 more bytes
- 2: after the header comes a number of 4 bytes, and after the entries this many blocks of 8 bytes. What they do isn't known

An entry has 88 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 64 | name |
| 0x40 | 4 | CRC-32 |
| 0x44 | 4 | where the pixels are, from the start of the file |
| 0x48 | 4 | zero |
| 0x4C | 4 | size of the pixels |
| 0x50 | 2 + 2 | width, height |
| 0x54 | 1 | number of mipmaps, with the picture itself |
| 0x55 | 1 | format |
| 0x56 | 2 | not known |

| Format | Pixels |
|---|---|
| 0x01 | 16 bits: 5 of red, 6 of green, 5 of blue |
| 0x03 | 24 bits |
| 0x05 | 16 bits, 4 for each part |
| 0x07 | 16 bits, 5 for a colour and 1 of alpha |
| 0x09 | 32 bits |
| 0x0B | 4 bits of grey |
| 0x0D | 4 bits of grey, 4 of alpha |
| 0x11 | 8 bits of alpha |
| 0x13 | 8 bits of grey |
| 0x15 | 8 bits of grey, 8 of alpha |
| 0x18 | ETC1 |
| 0x19 | ETC1 with alpha |

The stored picture has sides that are powers of two. The pixels are in tiles of 8 × 8, one row of tiles after the other.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia, Fantasy Life](https://en.wikipedia.org/wiki/Fantasy_Life): the game came out in 2012
- [Kuriimu2, `Ztex.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/N3DS/Image/Ztex.cs)
- [`ZtexSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/N3DS/Image/ZtexSupport.cs)
