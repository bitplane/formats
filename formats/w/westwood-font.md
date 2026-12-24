---
id: westwood-font
name: "Westwood font"
also_known_as: ["Westwood FNT", "Westwood Font Format"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Westwood Studios"]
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

# Westwood font

Bitmap fonts from the games of Westwood Studios, such as Eye of the Beholder, Dune II, Command & Conquer and Tiberian Sun. There are four versions. The later ones have a width for each letter and more than one colour.

## How to recognise it

There is no signature. In versions 2 to 4 the first two bytes give a size.

| Version | Mark |
|---|---|
| 1 | the file has exactly 1,024 bytes |
| 2 | the size in the first two bytes is that of the file less 2 |
| 3 | size of the file, then `00 05 0E 00` |
| 4 | size of the file, then `02 00 0E 00` |

## Versions and variants

| Version | Pixels | Games named by ModdingWiki |
|---|---|---|
| 1 | 1 bit, 8 × 8 | A Nightmare on Elm Street, Circuit's Edge, DragonStrike, Wargame Construction Set |
| 2 | 1 bit, up to 8 wide | Eye of the Beholder I to III, BattleTech: The Crescent Hawk's Revenge |
| 3 | 4 bits | Lands of Lore, The Legend of Kyrandia, Dune II, Command & Conquer, Red Alert |
| 4 | 8 bits | Tiberian Sun, the installer of Lands of Lore III |

## What opens it

| Program | What it does |
|---|---|
| Westwood Font Editor (Windows) | opens, saves and converts all four versions |
| [Engie File Converter](https://github.com/Nyerguds/EngieFileConverter) (Windows) | opens, saves and converts versions 3 and 4 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ModdingWiki: [version 1](https://moddingwiki.shikadi.net/wiki/Westwood_Font_Format_v1), [version 2](https://moddingwiki.shikadi.net/wiki/Westwood_Font_Format_v2), [version 3](https://moddingwiki.shikadi.net/wiki/Westwood_Font_Format_v3) and [version 4](https://moddingwiki.shikadi.net/wiki/Westwood_Font_Format_v4)
- [Engie File Converter: `FileFramesWwFntV3V4.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Westwood/FileFramesWwFntV3V4.cs), source of a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Westwood CPS](../w/westwood-cps.md): pictures of the same games
- [Westwood SHP](../w/westwood-shp.md): figures of the same games

## Technical specification

From the ModdingWiki. Numbers have the low byte first. All pixels go in rows from the top.

**Version 1.** 128 characters of 8 bytes, a byte for each row. The lowest bit is on the left.

**Version 2:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size of the file less 2 |
| 2 | 256 | for each of 128 characters, the offset of its pixels from the start of the file |
| 258 | 1 | height |
| 259 | 1 | width, up to 8 |
| 260 | | pixels, a byte for each row, the highest bit on the left |

**Versions 3 and 4:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size of the file |
| 2 | 1 | 0 for version 3, 2 for version 4 |
| 3 | 1 | 5 for version 3, 0 for version 4 |
| 4 | 2 | offset of the information, 14 |
| 6 | 2 | offset of the list of places |
| 8 | 2 | offset of the list of widths |
| 10 | 2 | offset of the pixels |
| 12 | 2 | offset of the list of heights |
| 14 | 3 | version 3: `12 10 00`. Version 4: zeros |
| 17 | 1 | version 3: number of the last character. Version 4: 0 |
| 18 | 1 | greatest height |
| 19 | 1 | greatest width |

- **Places**: two bytes for each character. They count from the start of the file in version 3, and from the start of the pixels in version 4. Characters that look the same can share a place.
- **Widths**: a byte for each character.
- **Heights**: two bytes for each character. The first tells how many rows to leave free at the top, the second how many rows are stored.

A row begins at a new byte. In version 3 a byte has two pixels, the left one in the low 4 bits. In version 4 each pixel has a byte.

The games do not use the number of the last character. ModdingWiki advises to count the entries of the lists instead.

## Open questions and notes

- The colours are not in the file. The games of version 4 have only 16 colours for fonts, though a byte could tell more.

## Sources

- Date: no source
- [version 1](https://moddingwiki.shikadi.net/wiki/Westwood_Font_Format_v1)
- [version 2](https://moddingwiki.shikadi.net/wiki/Westwood_Font_Format_v2)
- [version 3](https://moddingwiki.shikadi.net/wiki/Westwood_Font_Format_v3)
- [version 4](https://moddingwiki.shikadi.net/wiki/Westwood_Font_Format_v4)
- [Engie File Converter: `FileFramesWwFntV3V4.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Westwood/FileFramesWwFntV3V4.cs)
