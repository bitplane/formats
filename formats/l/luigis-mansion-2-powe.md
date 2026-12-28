---
id: luigis-mansion-2-powe
name: "Texture of Luigi's Mansion: Dark Moon"
also_known_as: ["POWE"]
kinds: ["texture"]
extensions: ["dict", "data"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Next Level Games"]
first_released: "<=2013"
date_basis: "sourced limit: the year of the game"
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

# Texture of Luigi's Mansion: Dark Moon

The textures of Luigi's Mansion: Dark Moon (Luigi's Mansion 2) on the Nintendo 3DS. They are not files of their own. A pair of files, `.dict` and `.data`, holds packed parts. One part has the headers of all textures, another the pixels and other data, and a third says which piece is where.

## How to recognise it

The `.dict` file begins with the bytes 58 24 F3 A9. The header of a texture begins with the number 0xE977D350, low byte first.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Switch Toolbox](https://github.com/KillzXGaming/Switch-Toolbox) (Windows) | shows and exports the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Switch Toolbox, [`TexturePOWE.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/NLG/LM2/TexturePOWE.cs), [`LM2_DICT.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/NLG/LM2/LM2_DICT.cs) and [`LM2_ChunkTable.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/NLG/LM2/LM2_ChunkTable.cs): the only reader opened

## Samples

None recorded yet.

## Original software

- [Luigi's Mansion 2](https://archive.org/details/ovvabc123-luigis-mansion-2-v-00), Nintendo 3DS, Europe, 2013
- [Luigi's Mansion: Dark Moon](https://archive.org/details/luigis-mansion-dark-moon-usa-en-fr-es_202606), Nintendo 3DS, USA

Neither was opened for this page.

## Related formats

- [Nintendo 3DS CTPK](../n/nintendo-3ds-ctpk.md): the same kinds of pixels

## Technical specification

The low byte comes first.

**`.dict`**: signature (4 bytes), 2 bytes not known, whether the parts are packed (1), a filler byte, number of parts (4), size of the largest packed part (4). At 0x2C comes one byte for each part, and then 16 bytes for each part: place in the `.data` file, size, packed size (4 each), and 4 bytes not known. The parts are packed with zlib.

The first part is a list of pieces. The third part has the headers of the textures, the fourth usually most of the other data, with the pixels.

**Header of a texture:**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | 0xE977D350 |
| 0x04 | 4 | number that names the texture |
| 0x08 | 4 | size of the pixels |
| 0x0C | 4 | a second one |
| 0x10 | 8 | not known |
| 0x18 | 2 | width |
| 0x1A | 2 | height |
| 0x1C | 3 | not known |
| 0x1F | 1 | number of mipmaps |
| 0x20 | 20 | not known |
| 0x34 | 1 | format, 0 to 13 as in CTPK |
| 0x35 | 3 | not known |

The pixels are in the tiles of the 3DS, with the bottom row first.

## Open questions and notes

- This page rests on one reader. A code search on GitHub in December 2026 showed no other among its first results.
- The program shows only the full picture and none of the mipmaps.

## Sources

- Maker: [Wikipedia: Luigi's Mansion: Dark Moon](https://en.wikipedia.org/wiki/Luigi%27s_Mansion:_Dark_Moon)
- Date: <https://en.wikipedia.org/wiki/Luigi%27s_Mansion:_Dark_Moon>
- [`TexturePOWE.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/NLG/LM2/TexturePOWE.cs)
- [`LM2_DICT.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/NLG/LM2/LM2_DICT.cs)
- [`LM2_ChunkTable.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/NLG/LM2/LM2_ChunkTable.cs)
