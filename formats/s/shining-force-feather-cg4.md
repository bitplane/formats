---
id: shining-force-feather-cg4
name: "Shining Force Feather graphics (CG4, CG8, SC4, SC8, CGT)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font", "texture", "document, catalogue or container"]
extensions: ["pac"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Flight-Plan"]
first_released: "<=2009"
date_basis: "sourced limit: the year of the game, [Wikipedia](https://en.wikipedia.org/wiki/Shining_Force_Feather)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification", "samples", "second reader"]
---

# Shining Force Feather graphics (CG4, CG8, SC4, SC8, CGT)

Tiles, tile maps and textures of the game Shining Force Feather for the Nintendo DS. They are often packed together in a `.pac` archive.

## How to recognise it

The first four bytes name the kind:

| Mark | Contents |
|---|---|
| `CG4 ` | tiles with 4 bits for each pixel, and colours |
| `CG8 ` | tiles with 8 bits for each pixel, and colours |
| `SC4 `, `SC8 ` | tile map for them |
| `CGT ` | texture |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Tinke](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/SF%20FEATHER/SF%20FEATHER/CGx.cs) (Windows, C#) | shows all of them. It also writes tiles, maps and archives. The program is no longer maintained |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Tinke: [`CGx.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/SF%20FEATHER/SF%20FEATHER/CGx.cs) for tiles and textures, [`SCx.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/SF%20FEATHER/SF%20FEATHER/SCx.cs) for maps and [`PAC.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/SF%20FEATHER/SF%20FEATHER/PAC.cs) for the archive

## Samples

None recorded yet.

## Original software

- Shining Force Feather

## Related formats

- [Nintendo DS NCGR / NCLR / NSCR](../n/nintendo-ds-ncgr-nclr-nscr.md): the usual tiles, colours and maps of the console
- [Nintendo DS textures (NSBTX)](../n/nintendo-ds-nsbtx.md): explains the texture kinds 1 to 7 of the console

## Technical specification

Numbers have the low byte first and are 4 bytes long if nothing else is said. Colours have 2 bytes with 5 bits each, red lowest.

**`CG4 ` and `CG8 `**

| Offset | Meaning |
|---|---|
| 0 | mark |
| 4 | four unknown numbers, the last two usually 0 |
| 20 | bytes of the tiles |
| 24 | not known |
| 28 | number of tiles |
| 32 | number of colours |
| 36 | offset of the tiles, 48 |
| 40 | offset of the colours |
| 44 | offset of an unknown part, or 0 |

Tiles have 8×8 pixels. With 4 bits the left pixel is in the low half of the byte.

**`SC4 ` and `SC8 `**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark |
| 4 | 16 | four unknown numbers, the third usually 0 |
| 20 | 2 | width in pixels |
| 22 | 2 | height in pixels |
| 24 | 4 | bytes of the map |
| 28 | 4 | the same once more |
| 32 | 2 each | entries: bits 0 to 9 tile number, bit 10 mirrored left to right, bit 11 mirrored top to bottom, bits 12 to 15 palette |

**`CGT `**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark |
| 4 | 12 | usually 0 |
| 16 | 4 | texture kind of the console, 1 to 7 |
| 20 | 4 | bytes of the pixels |
| 24 | 4 | length of the head |
| 28 | 4 | bytes of the colours |
| 32 | 4 | offset of the colours |
| 36 | 12 | three unknown numbers, the second is an offset |
| 48 | 4 | flag for a transparent colour |
| 52 | 2 | width as a power of two: 8 << n |
| 54 | 2 | height as a power of two: 8 << n |
| 56 | 4 | not known |
| 60 | | pixels in rows |

**`.pac`**: number of files (2 bytes), the bytes 01 00, a kind (4). Then follow offset and size of each file, 4 bytes each, counted in units of 16 bytes. A file in it can be packed with a method that the console has built in.

## Open questions and notes

- Tinke shows tiles in rows of 32 pixels. The file doesn't hold a width.
- Still to find: endings of the single files
- Still to find: meaning of the unknown fields

## Sources

- [Wikipedia: Shining Force Feather](https://en.wikipedia.org/wiki/Shining_Force_Feather): maker and year
- [`CGx.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/SF%20FEATHER/SF%20FEATHER/CGx.cs)
- [`SCx.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/SF%20FEATHER/SF%20FEATHER/SCx.cs)
- [`PAC.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/SF%20FEATHER/SF%20FEATHER/PAC.cs)
