---
id: dynamix-font
name: "Dynamix font"
also_known_as: ["FNT"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt", "f4", "f16", "dat"]
mime_types: []
platforms: ["DOS"]
developers: ["Dynamix"]
first_released: "<=1986"
date_basis: "sourced limit: the year of a game that uses it"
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

# Dynamix font

Bitmap fonts of the games by Dynamix, such as Rise of the Dragon, Betrayal at Krondor and Front Page Sports Football. ModdingWiki counts six versions. The numbers 1 to 6 are its own.

## How to recognise it

From version 3 on the file starts with `FNT:`. The size of the rest follows in 4 bytes, the low byte first. The next byte is FF for version 4 and FD for version 5.

## Versions and variants

| Version | What it is | Games named by ModdingWiki |
|---|---|---|
| 1 | no header, 8 pixels wide | Pete Rose Pennant Fever, Skyfox II, Arctic Fox |
| 2 | small header, one size for all characters | Abrams Battle Tank, The Train |
| 3 | version 2 in a block `FNT:` | Die Hard, MechWarrior, Deathtrack and others |
| 4 | width for each character, can be packed | Red Baron, Rise of the Dragon, Heart of China, The Incredible Machine and others |
| 5 | version 4 with 256 colours | Betrayal at Krondor, Front Page Sports Football |
| 6 | 256 colours, offsets in the header, no packing | Front Page Sports Football Pro |

## What opens it

| Program | What it does |
|---|---|
| [Westwood Font Editor](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileDynV4.cs) (Windows) | opens, saves and converts all six versions |
| [ScummVM](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/dgds/font.cpp) | plays some of the games and reads versions 3 and 4 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ModdingWiki: [version 1](https://moddingwiki.shikadi.net/wiki/Dynamix_Font_Format_v1), [versions 2 and 3](https://moddingwiki.shikadi.net/wiki/Dynamix_Font_Format_v2), [versions 4 and 5](https://moddingwiki.shikadi.net/wiki/Dynamix_Font_Format_v4), [version 6](https://moddingwiki.shikadi.net/wiki/Dynamix_Font_Format_v6)
- Westwood Font Editor: [`FontFileDynV1.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileDynV1.cs), [`FontFileDynV2.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileDynV2.cs), [`FontFileDynV4.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileDynV4.cs), [`FontFileDynV6.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileDynV6.cs)
- [ScummVM, `font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/dgds/font.cpp): the second reader

## Samples

None recorded yet.

## Original software

- [Rise of the Dragon](https://archive.org/details/000340-RiseOfTheDragon), Dynamix, floppy images, for DOS
- [Betrayal at Krondor, demo](https://archive.org/details/msdos_KRONDORZ_shareware), Dynamix, for DOS
- [Betrayal at Krondor 1.02](https://archive.org/details/betrayal-at-krondor-us-1996-dos-1.02-sierraoriginals), the CD-ROM of 1996, for DOS
- [Front Page Sports: Football](https://archive.org/details/fpsf-92), 1992, the original disks, for DOS

## Related formats

[Dynamix pictures (BMP, SCR)](../d/dynamix-bmp.md) has the pictures of the same games, in the same kind of blocks and with the same packing.

## Technical specification

Numbers have the low byte first. In all versions the highest bit is on the left, the top row comes first, and a row starts with a new byte.

**Version 1.** 96 characters from the space (32) on, 8 pixels wide. There are 2 or 4 bits for each pixel, but only the lowest and the highest value are used. The height is the length of the file / (96 × bits).

**Versions 2 and 3.** Four bytes: width, height, first character, number of characters. Then the characters, with 1 bit for each pixel. In version 3 this comes after the 8 bytes of the block.

**Versions 4 and 5.** Offsets count from the end of the 8 bytes of the block.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | FF for version 4, FD for version 5 |
| 1 | 1 | greatest width |
| 2 | 1 | height |
| 3 | 1 | row of the base line |
| 4 | 1 | first character |
| 5 | 1 | number of characters, N |
| 6 | 2 | size of the unpacked data |
| 8 | 1 | packing: 0 none, 1 runs, 2 LZW |
| 9 | 4 | the size again |
| 13 | | data |

The page about [Dynamix pictures (BMP, SCR)](../d/dynamix-bmp.md) describes both kinds of packing. The unpacked data has N offsets of 2 bytes, N widths of one byte, then the characters. The offsets count from the first character, right after the widths. Version 4 has 1 bit for each pixel, version 5 one byte.

**Version 6.** Offsets count from the end of the 8 bytes of the block.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | offset of the list of offsets |
| 0x04 | 4 | offset of the list of widths |
| 0x08 | 4 | offset of the first character, S |
| 0x0C | 1 | not known |
| 0x0D | 1 | row of the base line |
| 0x0E | 1 | first character |
| 0x0F | 1 | number of characters |
| 0x10 | 1 | greatest width |
| 0x11 | 1 | height |

The list of offsets has 2 bytes for each character, to which S is added. The list of widths has one byte for each. A character has width × height pixels with one byte each.

## Open questions and notes

- ScummVM takes one byte for each row in version 3. That is only right for fonts up to 8 pixels wide.
- ScummVM's games have no fonts of versions 5 and 6, and its code doesn't know them. It would read version 5 as version 3.

## Sources

- Date: [Wikipedia, Arcticfox](https://en.wikipedia.org/wiki/Arcticfox): the game came out in 1986. The format is at least as old
- [version 1](https://moddingwiki.shikadi.net/wiki/Dynamix_Font_Format_v1)
- [versions 2 and 3](https://moddingwiki.shikadi.net/wiki/Dynamix_Font_Format_v2)
- [versions 4 and 5](https://moddingwiki.shikadi.net/wiki/Dynamix_Font_Format_v4)
- [version 6](https://moddingwiki.shikadi.net/wiki/Dynamix_Font_Format_v6)
- [`FontFileDynV1.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileDynV1.cs)
- [`FontFileDynV2.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileDynV2.cs)
- [`FontFileDynV4.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileDynV4.cs)
- [`FontFileDynV6.cs`](https://github.com/Nyerguds/WWFontEditor/blob/ecfe3095662a346cb4875922b214d76ccb541291/WWFontEditor/Domain/FontTypes/FontFileDynV6.cs)
- [ScummVM, `font.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/dgds/font.cpp)
