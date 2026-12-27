---
id: executioners-sprite
name: "Executioners sprites and pictures (VOL)"
also_known_as: ["Executioners RLE"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["vol"]
mime_types: []
platforms: ["DOS"]
developers: ["Bloodlust Software"]
first_released: "<=1992"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Executioners sprites and pictures (VOL)

The figures of the DOS fighting game Executioners, in 256 colours, with one character to a file. The same packing is used for single pictures and for the game's font.

## How to recognise it

A packed picture starts with hexadecimal `10`, the width, the height and `FF`. A sprite file starts with a number (2 bytes, low byte first) that is a multiple of 13; go that many bytes on from offset 2, and there must be such a picture.

## Versions and variants

| Kind | Where |
|---|---|
| set of sprites | files ending in `CHAR.VOL`, and `BOSS3.VOL` |
| single picture | inside the game's archive |

Many other things in this game end in `.vol` too, such as the archive itself, palettes and plain 320x200 screens without a header.

## What opens it

| Program | What it does |
|---|---|
| [Engie File Converter](https://github.com/Nyerguds/EngieFileConverter) (open source, Windows) | reads the sprite files and the single pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Nothing from the makers was found.

- ModdingWiki: [Executioners RLE Format](https://moddingwiki.shikadi.net/wiki/Executioners_RLE_Format) and [Executioners Sprite Format](https://moddingwiki.shikadi.net/wiki/Executioners_Sprite_Format)
- [Engie File Converter: `FileFramesExec.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Bloodlust/FileFramesExec.cs). It agrees with the wiki

## Samples

None recorded yet.

## Original software

- [Executioners](https://archive.org/details/Executioners) (Bloodlust Software, 1992) for DOS, the shareware game and a demo
- [Executioners, another copy](https://archive.org/details/msdos_Executioners_1992) (1992)
- [Executioners for the PC-98](https://archive.org/details/executioners-pc98) (Softec, 1993). Whether it has the same files is not known

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers are 2 bytes, low byte first. Those for places can be negative.

**Packed picture:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | hexadecimal `10` |
| 1 | 1 | width |
| 2 | 1 | height |
| 3 | 1 | hexadecimal `FF` |
| 4 | | pixels |

The pixels are packed line by line from the top, and no command goes past the end of a line. If the high bit of a byte is set, the low seven bits are the number of clear pixels to skip (Engie File Converter fills them with colour 255). If not, the byte says how many pixels follow, one byte each. The original files have one more byte at the end, without a use.

**Sprite file.** It starts with the size of its table (2 bytes). The table has 13 bytes for each sprite:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size of the packed picture |
| 2 | 2 | number of the frame |
| 4 | 2 + 2 | x and y at which to draw it |
| 8 | 2 + 2 | x and y when the figure looks the other way |
| 12 | 1 | not known; perhaps whether it is in front or behind |

After the table come the packed pictures in the same order. There is no list of positions; add up the sizes.

The colours are in separate palette files.

## Open questions and notes

None recorded yet.

## Sources

- [ModdingWiki: Executioners](https://moddingwiki.shikadi.net/wiki/Executioners) (year)
- [Executioners RLE Format](https://moddingwiki.shikadi.net/wiki/Executioners_RLE_Format)
- [Executioners Sprite Format](https://moddingwiki.shikadi.net/wiki/Executioners_Sprite_Format)
- [Engie File Converter: `FileFramesExec.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Bloodlust/FileFramesExec.cs)
