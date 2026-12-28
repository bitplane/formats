---
id: graph-saurus
name: "Graph Saurus"
also_known_as: ["グラフサウルス"]
kinds: ["raster"]
extensions: ["sr5", "sr6", "sr7", "sr8", "srs", "sri", "gl5", "gl7", "gl8", "gls", "pl5", "pl7"]
mime_types: []
platforms: ["MSX2"]
developers: ["Bit²"]
first_released: "1989"
date_basis: "sourced; version 1.0 of the program"
registry_ids:
  just_solve: "Graph Saurus"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["graphSaurus"]
opened_by: "open tool"
status: researched
needs: []
---

# Graph Saurus

Graph Saurus is a paint program for the MSX2 computers by Bit². Version 1.0 came out in November 1989, version 2.0 in 1991, and version 2.1 with a tool for interlaced pictures in July 1993. It has one format for each of the computer's graphics modes.

## How to recognise it

| First bytes | What it is |
|---|---|
| `FE 00 00 00 6A 00 00` | plain file for screen 5 |
| `FE 00 00 00 D4 00 00` | plain file for screens 7, 8 and 12 |
| `FD 00 00`, two bytes for the length, `00 00` | packed file |

`.sri` files have no header and exactly 108,544 bytes. Pieces of pictures (`.gl5` and so on) begin with their width and height: see [MSX2 GL / SH](../m/msx2-gl-sh.md).

Names other tools give it: `Graph Saurus bitmap`, `MSX Graph Saurus`.

## Versions and variants

| Extension | Picture | Source |
|---|---|---|
| `.sr5` | screen 5: 256 × 212, 16 colours | RECOIL, viewer by uniskie |
| `.sr6` | screen 6: 512 × 212, 4 colours | RECOIL; also the viewer |
| `.sr7` | screen 7: 512 × 212, 16 colours | RECOIL, viewer |
| `.sr8` | screen 8: 256 × 212, 256 fixed colours | RECOIL, viewer |
| `.srs` | screen 12: 256 × 212, up to 19,268 colours | RECOIL, viewer |
| `.sri` | two pictures of screen 7, shown in turn: 512 × 424, 16 colours | RECOIL |
| `.gl5`, `.gl7`, `.gl8`, `.gls` | a piece of a picture | viewer |
| `.pl5`, `.pl7` | the colours for a picture | RECOIL, viewer |

The writer of the viewer doesn't list `.sr6` in the notes about Graph Saurus itself, only among the extensions of the viewer, so it isn't sure that the paint program made such files. The viewer also uses `.r50` and `.r51`, `.r70` and `.r71` and so on for the two halves of an interlaced picture; its writer calls these a private habit.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: screens 5 to 8, packed or not, with the colours from the second file; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

[MSX Graphics Viewer](https://github.com/uniskie/MSX_MISC_TOOLS/tree/c4e2fa61e5df0e1c2895ce2f19e8b0e8cd19b6c9/GSRLE), an open viewer for the browser by uniskie, shows plain and packed files and also writes them. The same folder has a converter for the command line, which packs [MSX BASIC](../m/msx-basic-graphics.md) pictures.

A decoder in [bitplane/datatypes](https://github.com/bitplane/datatypes/blob/a9aebd50abb6149a4df771b0d15ed7701d3a28a6/formats/msx/decode.c), a set of picture readers for the Amiga, reads `.sr5` to `.sr8`, `.srs` and `.sri`. Its repository has files for Claude (`CLAUDE.md`), and some commits are marked as written with it.

## Documentation

- [Notes on the format](https://github.com/uniskie/MSX_MISC_TOOLS/blob/c4e2fa61e5df0e1c2895ce2f19e8b0e8cd19b6c9/GSRLE/readme.md) by uniskie (Japanese): header, packing and extensions, worked out from files.
- [An article about the viewer](https://note.com/unimsx/n/n35f1acdf7dc0) by the same author (Japanese): what it reads and writes.
- [The MSX decoder of bitplane/datatypes](https://github.com/bitplane/datatypes/blob/a9aebd50abb6149a4df771b0d15ed7701d3a28a6/formats/msx/decode.c): the packing and the screen modes; it follows RECOIL.

## Samples

- [creature.pma](http://www.msxarchive.nl/pub/msx/graphics/creature.pma) ([PMA](https://fileformats.archiveteam.org/wiki/PMA) archive)
- [Xee forum thread](https://bitbucket.org/WAHa_06x36/xee/issues/310/support-for-msx-image-formats) → MSXimages.zip, MSXImages2.zip
- <http://marmsx.msxall.com/msxvw/oldmsxvw/imgs.zip>
- [dexvert samples: graphSaurus](https://sembiance.com/fileFormatSamples/image/graphSaurus/)

## Original software

In the [TOSEC set for the MSX2](https://archive.org/details/MSX_MSX2_TOSEC_2012_04_23) at the Internet Archive:

- [Graph Saurus 1.0](https://archive.org/download/MSX_MSX2_TOSEC_2012_04_23/MSX_MSX2_TOSEC_2012_04_23.zip/MSX%20MSX2%20%5BTOSEC%5D%2FMSX%20MSX2%20-%20Applications%20-%20%5BDSK%5D%20%28TOSEC-v2012-04-15_CM%29%2FGraph%20Saurus%20v1.0%20%281989%29%28Bit2%29%28JP%29.zip) (100,243 bytes)
- Graph Saurus 2.0: [disk 1](https://archive.org/download/MSX_MSX2_TOSEC_2012_04_23/MSX_MSX2_TOSEC_2012_04_23.zip/MSX%20MSX2%20%5BTOSEC%5D%2FMSX%20MSX2%20-%20Applications%20-%20%5BDSK%5D%20%28TOSEC-v2012-04-15_CM%29%2FGraph%20Saurus%20v2.0%20%281991%29%28Bit2%29%28JP%29%28Disk%201%20of%202%29.zip) (139,256 bytes) and [disk 2](https://archive.org/download/MSX_MSX2_TOSEC_2012_04_23/MSX_MSX2_TOSEC_2012_04_23.zip/MSX%20MSX2%20%5BTOSEC%5D%2FMSX%20MSX2%20-%20Applications%20-%20%5BDSK%5D%20%28TOSEC-v2012-04-15_CM%29%2FGraph%20Saurus%20v2.0%20%281991%29%28Bit2%29%28JP%29%28Disk%202%20of%202%29.zip) (164,507 bytes)

None of them was opened for this page. No copy of version 2.1 was found.

## Related formats

- [MSX BASIC graphics](../m/msx-basic-graphics.md)
- [MSX2 GL / SH](../m/msx2-gl-sh.md): pieces of pictures, also saved by Graph Saurus

## Technical specification

From RECOIL's source and uniskie's notes, which agree on the packing. Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | `FE` = plain, `FD` = packed |
| 1 | 2 | 0 |
| 3 | 2 | length of the data after the header. In the files of [MSX BASIC](../m/msx-basic-graphics.md) the last address stands here, which is one less |
| 5 | 2 | 0 |
| 7 | | the pixels |

### Packing

Whole bytes are packed. The first byte of each step decides:

| First byte | What follows | Result |
|---|---|---|
| 0 | a count, then a value | the value, as many times as the count; a count of 0 means 256 |
| 1 to 15 | a value | the value, as many times as the first byte |
| 16 to 255 | nothing | the byte itself |

So a single byte below 16 always takes two bytes. RECOIL unpacks screens 7, 8 and 12 to 54,272 bytes and ignores a missing end, because some files are cut short. For screens 5 and 6 it reads only plain files; uniskie's notes have packed ones for screen 5 too.

### Pixels

The rows run from top to bottom, without gaps.

| Screen | Bytes in a row | Pixels |
|---|---|---|
| 5 | 128 | 4 bits each, the high half on the left |
| 6 | 128 | 2 bits each, the highest on the left |
| 7 | 256 | 4 bits each, the high half on the left |
| 8 | 256 | 1 byte each: `GGGRRRBB` |
| 12 | 256 | 1 byte each; four pixels share their colour, as described for [MSX2 GL / SH](../m/msx2-gl-sh.md) |

Pictures usually have 212 rows. RECOIL also accepts 256 rows, in screens 7, 8 and 12 only in plain files of 65,543 bytes.

`.sri` is the plain pixels of screen 7 with 424 rows and no header.

### Colours

The colours of screens 5 to 7 are in a second file with the same name and `.pl5`, `.pl6` or `.pl7`. Each colour takes two bytes, `0RRR0BBB` and `00000GGG`, and 16 of them 32 bytes. According to uniskie's notes the paint program saves eight such sets, to switch between. Without the file RECOIL uses the standard colours of the MSX2.

## Open questions and notes

- RECOIL also accepts plain files whose length field is one less (`D3FF` instead of `D400`), as MSX BASIC writes it.

## Sources

- Dates and maker: Generation MSX on [version 1.0](https://forums.generation-msx.nl/software/bitsup2/graph-saurus-graphic-tool-ver10/1344), [version 2.0](https://forums.generation-msx.nl/software/bit2/graph-saurus-graphic-tool-ver20/1560) and [version 2.1](https://forums.generation-msx.nl/software/bitsup2/graph-saurus-utility-v21-interlace-mode-plus/6267)
- [TOSEC set for the MSX2](https://archive.org/details/MSX_MSX2_TOSEC_2012_04_23): list of its files
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Graph_Saurus), CC0
- [recoil: `recoil.fu` line 8034](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8034)
- [Notes on the format](https://github.com/uniskie/MSX_MISC_TOOLS/blob/c4e2fa61e5df0e1c2895ce2f19e8b0e8cd19b6c9/GSRLE/readme.md)
- [An article about the viewer](https://note.com/unimsx/n/n35f1acdf7dc0)
- [The MSX decoder of bitplane/datatypes](https://github.com/bitplane/datatypes/blob/a9aebd50abb6149a4df771b0d15ed7701d3a28a6/formats/msx/decode.c)
