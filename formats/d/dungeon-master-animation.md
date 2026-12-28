---
id: dungeon-master-animation
name: "Dungeon Master animation"
also_known_as: []
kinds: ["animation"]
extensions: ["dat", "anm"]
mime_types: []
platforms: ["Amiga", "DOS", "FM Towns", "NEC PC-98", "Sharp X68000", "Sega CD"]
developers: ["FTL Games"]
first_released: "<=1990"
date_basis: "sourced limit: the year of the versions of Chaos Strikes Back that have such files"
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

# Dungeon Master animation

Title, story and end sequences of the role-playing games Dungeon Master, Chaos Strikes Back and Dungeon Master II. The file is a list of small orders: set the colours, show a picture, change parts of it, play a sound, repeat.

## How to recognise it

The file starts with `AN` and the bytes 0, 8, 0, 0, or with `BR` and then `AN` six bytes later. Names are `TITLE`, `TITL.DAT`, `END`, `ENDA.DAT`, `STORY.ANM` and the like.

## Versions and variants

The Sega CD has its own orders, with pictures that aren't packed.

Some versions use other files. Chaos Strikes Back for the Atari ST keeps its pictures in the general archive ([Dungeon Master GRAPHICS.DAT](../d/dungeon-master-graphics-dat.md)). Dungeon Master II has Interplay MVE films on PCs and QuickTime films on the Macintosh.

## What opens it

| Program | What it does |
|---|---|
| [Animation File Decoder](http://dmweb.free.fr/community/tools/dm-csb-and-dmii-data-files-and-animations-decoders-for-pc/) 1.1 | takes the animations of most versions of the games apart. A script for Windows (VBScript), by the author of the description. It can take several minutes |
| [ReDMCSB](http://dmweb.free.fr/community/redmcsb/) | the source code of the first two games, worked out again from the programs. Its page doesn't say whether it covers the animations |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Description in the Dungeon Master Encyclopaedia](http://dmweb.free.fr/community/documentation/file-formats/animations/)

## Samples

- [Dungeon Master 3.4 for DOS](https://archive.org/download/dungeon-master-i-ii-skullkeep/Dungeon-Master_DOS_EN_Version-34.zip), a ZIP file: `TITLE` (12,002 bytes) and `END` (364,196 bytes), both of October 1991

## Original software

- [Dungeon Master II for the Amiga](http://dmweb.free.fr/games/dungeon-master-ii/editions/amiga/): six disks
- [Dungeon Master 3.4 for DOS](https://archive.org/download/dungeon-master-i-ii-skullkeep/Dungeon-Master_DOS_EN_Version-34.zip) (1992) and, in the same place, [Dungeon Master II](https://archive.org/details/dungeon-master-i-ii-skullkeep)
- The [Dungeon Master Encyclopaedia](http://dmweb.free.fr/) has disks and discs of the other versions

None of them was opened for this page.

## Related formats

- [Dungeon Master GRAPHICS.DAT](../d/dungeon-master-graphics-dat.md)

## Technical specification

Numbers have the high byte first.

Each order has a header of 6 bytes: two letters, the size of its data (2 bytes) and a value (2). The data follows.

| Letters | Meaning | Value | Data |
|---|---|---|---|
| `AN` | size of the animation | 0 | 8 bytes: width, height, bits for a pixel (4), an unknown number |
| `PL` | palette | 0 | 66 bytes: the number 16, then for each colour its number, red, green and blue, one byte each. Only the low half of a byte counts |
| `P8` | palette for screens with fixed colours | 0 | 16 bytes, see below |
| `EN` | whole picture | how many frames it stays | a packed picture |
| `DL` | changes to the last picture | how many frames it stays | `FF 81`, then a packed picture |
| `FO`, `NE`, `BN` | repeat | `FO`: how many times | none |
| `BR` | can the player stop it? | 0 no, 1 yes | none |
| `WA` | wait | 1 for the sound, 2 for the CD, 3 for the music | none |
| `DO` | end | 0 | none, even if the size says 8 |
| `SD`, `SF`, `SO` | sound: data, name of a file, play it | `SO`: its number from 1 | |
| `MD`, `MF`, `MI` | music: a MIDI file, name of a file, play it | `MI`: its number from 1 | |
| `TD`, `TR` | track of the CD, stop the music | | none |

**Pictures.** A packed picture has the first 16-colour form of [Dungeon Master GRAPHICS.DAT](../d/dungeon-master-graphics-dat.md), which that page describes. A `DL` picture uses two extra commands of it to leave pixels as they were. So a picture in the middle needs the last `EN` and all `DL` after it. The description estimates 6 frames in a second.

**Repeating.** `FO` starts the part to repeat, `NE` ends it and `BN` comes one order later. The order after `FO` is done only the first time. The order between `NE` and `BN` is done each time except the last. When `FO` says more than 10, version 3.4 of Dungeon Master for PCs plays the part only once, by mistake.

**`P8`.** On a PC each byte is the number of a colour of the EGA palette. On the PC-98 with 8 colours a pixel of the animation is four on the screen, two by two. Bits 1 to 3 are red, green and blue of the left two. Bits 4 to 6 are red, green and blue of the one at the top right. Bit 0 says that the one at the bottom right has the same colour as the one above it, else it is black.

**Sega CD**

| Letters | Meaning | Value | Data |
|---|---|---|---|
| `FS` | whole picture | unknown | time (4 bytes), then 32000 bytes: 320 × 200 pixels, high half of a byte first |
| `GD` | changes | number n of tiles | time (4 bytes), n × 34 bytes of tiles, n × 4 bytes of places |
| `CU` | screen | 1 black, 0 shown | none |
| `XA` | what to show when the player stops the animation | 0 | 32094 bytes: `CU`, `PL`, `FS` and `CU` with their headers |

A tile is its name (2 bytes) and 8 × 8 pixels in 32 bytes. A place is 2 bytes and the name of the tile to put there (2). In the first number bits 1 to 6 are x and bits 7 to 11 are y, both in steps of 8 pixels. Times only grow and seem to follow the sound.

## Open questions and notes

- The page rests on one description, made from 30 files and partly checked against the Amiga programs.

## Sources

- [Animation File Decoder](http://dmweb.free.fr/community/tools/dm-csb-and-dmii-data-files-and-animations-decoders-for-pc/) and [ReDMCSB](http://dmweb.free.fr/community/redmcsb/)
- Date: <https://en.wikipedia.org/wiki/Chaos_Strikes_Back>
- [Description in the Dungeon Master Encyclopaedia](http://dmweb.free.fr/community/documentation/file-formats/animations/)
