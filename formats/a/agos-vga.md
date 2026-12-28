---
id: agos-vga
name: "AGOS graphics (VGA)"
also_known_as: ["AdventureSoft VGA", "HorrorSoft VGA"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["vga", "out", "pkd"]
mime_types: []
platforms: ["DOS", "Amiga", "Atari ST", "Atari STE", "Windows"]
developers: ["Horror Soft", "Adventure Soft"]
first_released: "<=1990"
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

# AGOS graphics (VGA)

The pictures of the adventure games made by Horror Soft and Adventure Soft: the two Elvira games, Waxworks, Simon the Sorcerer and later ones. The files come in pairs. One has the animation scripts and the colours, the other a list of pictures.

## How to recognise it

There is no signature. In the picture file, the first entry of the list that isn't all zero starts with the length of the list itself, so that 4-byte number is a multiple of 8. File names end in the kind: `011.VGA` has scripts and colours, `012.VGA` has pictures.

## Versions and variants

| Game | Pixels | Numbers |
|---|---|---|
| Elvira (1990), Elvira II, Waxworks for DOS | 16 colours, 2 pixels in a byte | high byte first |
| Simon the Sorcerer 1 and 2 for DOS | the same for sprites; backgrounds have 32 colours, 5 bits each | high byte first |
| The Feeble Files, Puzzle Pack | 256 colours, a byte each | low byte first |
| Amiga and Atari ST versions (`.out`, packed as `.pkd`) | 4 bit planes, 5 in some versions of Simon | high byte first |

The PC-98 version of Elvira keeps the picture list in `.GR2` files and has low byte first in the list.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) (open source) | plays the games, and can write the pictures to BMP files as a debugging option |
| [Engie File Converter](https://github.com/Nyerguds/EngieFileConverter) (open source, Windows) | reads and writes the 16-colour DOS picture files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description from the makers was found. The first link explains the 16-colour files, the others are source code:

- [ModdingWiki: AGOS VGA Format](https://moddingwiki.shikadi.net/wiki/AGOS_VGA_Format). Its table of fields says low byte first, which both readers contradict
- [Engie File Converter: `FileFramesAdvVga.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/AdvSoft/FileFramesAdvVga.cs)
- [ScummVM: `vga.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agos/vga.cpp) (list entries, choice of colours), [`gfx.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agos/gfx.cpp) (unpacking), [`debug.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agos/debug.cpp) (all kinds of pixels) and [`res_ami.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agos/res_ami.cpp) (bit planes)

## Samples

None recorded yet.

## Original software

- [Elvira](https://archive.org/details/000207-Elvira), 1990, disks for DOS
- [Simon the Sorcerer, demo](https://archive.org/details/SimonTheSorcererDemo), Adventure Soft, 1993, for DOS
- [Simon the Sorcerer, demo for the Amiga](https://archive.org/details/Simon_the_Sorcerer_Amiga_demo), 1993
- [Simon the Sorcerer II, demo](https://archive.org/details/SimonTheSorcererIiTheLionTheWizardAndTheWardrobeDemo), 1995, for DOS

None of them was opened for this page.

## Related formats

None known.

## Technical specification

**The picture file** starts with a list of 8-byte entries. Numbers are high byte first, except in the last two games.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | where the pixels start, from the start of the file |
| 4 | 2 | height; the top bit means that the pixels are packed |
| 6 | 2 | width |

Entry 0 is often empty, with all fields 0, and other entries can be too. There is no count: the list ends where the first picture starts. ScummVM reads only 8 bits of the height for the 16-colour games.

**Pixels, not packed.** 16-colour pictures have the left pixel in the high half of each byte, rows from the top, and each row is a whole number of bytes. In the backgrounds of Simon the Sorcerer (320 wide and 134, 135 or 200 high) every 5 bytes hold 8 pixels of 5 bits, the first in the highest bits.

**Packed pixels** go down each column of bytes in turn, starting at the left. A 16-colour column is two pixels wide. Each run starts with a signed byte:

| Value | Meaning |
|---|---|
| 0 to 127 | repeat the next byte (value + 1) times |
| -1 to -128 | copy that many bytes as they are |

Runs can go on from one column to the next. Pictures wider than the screen are cut into upright strips 8 pixels wide, and higher ones into strips of 8 rows. They start with a 4-byte offset for each strip, which counts from the place where that offset itself stands. Every strip is packed by itself with the same runs, but here a byte is always one pixel: upright strips go down their 8 columns in turn, flat ones along their 8 rows.

**Bit planes** (Amiga, Atari ST): not packed, each group of 16 pixels has one 2-byte word for each plane, high bit left, plane 0 first. In Simon with 16 colours the planes are stored whole, one after another. Packed pictures begin with a 4-byte offset for each plane, from the start of the picture. The planes are packed by themselves, with the same runs but of 2-byte words. Unpacked, the words go down each column of 16 pixels in turn, starting at the left, and not along the rows.

**Colours** are in the other file of the pair:

| Games | Where | Each colour |
|---|---|---|
| Elvira, Waxworks | a 2-byte number at offset 6 says where; 32 bytes for each palette | 2 bytes, `0RGB` in hex digits; ScummVM multiplies each by 32 |
| Simon the Sorcerer | from offset 6, 96 bytes for each palette (32 colours) | 3 bytes, red, green, blue, 0 to 63 |
| The Feeble Files, Puzzle Pack | from offset 6, 768 bytes for each palette | the same |

Which palette goes with which picture is decided by the scripts, so it can't be told from the picture file.

## Open questions and notes

- Personal Nightmare, an earlier game from the same maker, has a related kind of file that is not covered here.
- The text for the 256-colour pictures that aren't packed is taken from ScummVM's picture dump, which is a debugging aid.

## Sources

- [ScummVM wiki: Elvira: Mistress of the Dark](https://wiki.scummvm.org/index.php/Elvira:_Mistress_of_the_Dark) (year, maker and files)
- [ModdingWiki: AGOS VGA Format](https://moddingwiki.shikadi.net/wiki/AGOS_VGA_Format)
- [Engie File Converter: `FileFramesAdvVga.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/AdvSoft/FileFramesAdvVga.cs)
- [ScummVM: `vga.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agos/vga.cpp)
- [`gfx.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agos/gfx.cpp)
- [`debug.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agos/debug.cpp)
- [`res_ami.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/agos/res_ami.cpp)
