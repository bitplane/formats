---
id: grabber
name: "GRABBER"
also_known_as: []
kinds: ["raster"]
extensions: ["com", "exe"]
mime_types: []
platforms: ["DOS"]
developers: ["Gerald A. Monroe"]
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: "GRABBER"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["grabber"]
opened_by: "open tool"
status: researched
needs: []
---

# GRABBER

GRABBER is a screen capture utility for DOS, developed by Gerald (Jerry) A. Monroe.

Images are saved as self-displaying executable files. Older versions use [COM](https://fileformats.archiveteam.org/wiki/DOS_executable_(.com)) format, and newer versions use [EXE](https://fileformats.archiveteam.org/wiki/MS-DOS_EXE).

## How to recognise it

[Information here might not be complete -- more research needed. Note that, for a given version, files using older (text, CGA) screen modes may be quite different from files using newer (EGA, VGA) screen modes.]

v2.10-2.20 (COM format): No readable signature. The first 16 bytes are

 fb be 81 00 8a 4c ff 30 ed 09 c9 74 20 56 fc ac

v3.0 to 3.30 (COM format): There's a string at offset 5 that's either

 All Code Copyright (C) 1988 Gerald A. Monroe

or

 All Code Copyright (C) 1988, 1989 Gerald A. Monroe

v3.34-3.35 (COM format): There's a string at offset 5 that starts with

 This file was created by GRABBER.COM Version

Early EXE format (~3.50): Verification needed. At offset 49 is the string
 All Code Copyright (C) 1987-1990 by G. A. Monroe

v3.60-3.98 EXE format: At offset 49 is the string
 Created by GRABBER

Names other tools give it: `GRABBER COM`, `deark: grabber`.

## Versions and variants

The ArchiveTeam wiki has a list of versions by year; see the technical specification below.

## What opens it

| Program | What it does |
|---|---|
| the file itself, on DOS | shows its picture |
| deark | reads most `.com` files up to version 3.35 and most `.exe` files; some versions between are not read |
| tools that come with GRABBER 3.87 and later | convert to GIF, PCX and others |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- Versions 3.90 and earlier include some DEMO*.EXE or DEMO*.COM sample files.
- [AMENU310.ZIP](http://cd.textfiles.com/nightowl/nopv06/029A/AMENU310.ZIP) → SCREEN_?.COM
- [gas06.zip](http://cd.textfiles.com/ultimateswco/gas/gas06.zip) → SCREEN_A.COM
- [ANDANTE.ZIP](http://cd.textfiles.com/soundsensations/MIDIFILE/ZIPFILES/ANDANTE.ZIP) → README.COM
- [BIBLMIND.ZIP](http://cd.textfiles.com/psl/pslv3nv03/HOME/DOS/BIBLE_GA/BIBLMIND.ZIP) → README.COM
- [fedjobs.zip](http://cd.textfiles.com/ccbcurrsh1/textfile/fedjobs.zip) → FJOBS.ZIP → DEMO.ZIP → SCREEN??.COM
- [Solar Heaven](https://archive.org/details/SolarHeaven) → olddemo/scr*.exe
- [GRABBER.ZIP](https://archive.org/download/RBBSIABOX/RBBSIABOX31.cdr/HDNO/GRABBER.ZIP) → *.COM, excluding GRABBER.COM
- [dexvert samples: grabber](https://sembiance.com/fileFormatSamples/image/grabber/)

## Original software

- GRABBER
  - v2.10 (with samples): [RBBS in a Box - Ver 3.1, Number 1](https://archive.org/details/RBBSIABOX) → HDNO/GRABBER.ZIP
    - v2.10 (without samples): [grabber.zip](http://cd.textfiles.com/gigabytesw/003a/grabber.zip)
  - v2.20: [All Fritz](https://archive.org/details/AllFritz) → FILES/GRAPTIES/GRABBER2.LZH
  - v3.0: [The Melting Pot 2.0](https://archive.org/details/TheMeltingPot20) → MEALMAST/MYRECIPE.ZIP → GRABBER.COM (bare executable)
  - [v3.2](http://cd.textfiles.com/swextrav1993/disk3/scrnutil/graber32.zip)
  - v3.2K: Some of the files in [Frostbyte's DOS Collection](https://archive.org/details/frostbyte_1980s_DOS_collection) → floppyshareware//NWUG/CGAUTIL7.ZIP
  - [v3.3](http://cd.textfiles.com/gigabytesw/001a/grabb3.zip)
  - [v3.34](http://cd.textfiles.com/swextrav1993/disk1/grprogs/grabb334.zip)
  - v3.35: [RBBS in a Box - Ver 3.1, Number 1](https://archive.org/details/RBBSIABOX) → HDNO/GRABV335.ZIP
  - "v3.50" German translation by Rudi Lehnert: <https://discmaster.textfiles.com/browse/33122/prog11-20.zip/PROG_19/PLC_PA22.ZIP/ARCHIV1.ARJ/PCGED293/GRABBER>
  - [v3.60](http://cd.textfiles.com/swextrav1993/disk1/grprogs/grabb360.zip)
  - [v3.70](http://cd.textfiles.com/californiacollect/his034/grabb370.zip)
  - [v3.73](http://cd.textfiles.com/californiacollect/his034/grabb373.zip)
  - [v3.77](http://cd.textfiles.com/swextrav1993/disk3/scrnutil/grabb377.zip)
  - v3.80: [PC Sig Library 10th Edition](https://archive.org/details/The_PC-Sig_Library_Shareware_for_the_IBM_PC_and_Compatibles_PC-SIG_Tenth_Edition) → PC_SIGCD/27/7/DISK2775.ZIP
  - [v3.81](http://cd.textfiles.com/swextrav1993/disk3/scrnutil/grabb381.zip)
  - v3.84: [Frostbyte's DOS Collection](https://archive.org/details/frostbyte_1980s_DOS_collection) → floppyshareware/KAND/GRABB384.ZIP
  - [v3.85](http://cd.textfiles.com/640swstudio/UTILITY/GRABBR38.ZIP)
  - [v3.87](http://cd.textfiles.com/swextrav1993/disk1/grprogs/grabb387.zip)
  - [v3.90](http://cd.textfiles.com/tigershareware/x16/grabb390.zip)
  - v3.91: [PC Sig Library 12th Edition](https://archive.org/details/PC-Sig_Library_12th_Edition_PC-SIG_1993) → gra/disk2775.zip
  - [v3.92](http://cd.textfiles.com/megarom/megarom1/SCREEN/GRABB392.ZIP)
  - [v3.93](http://cd.textfiles.com/nopv07/042A/GRABB393.ZIP)
  - [v3.94](http://cd.textfiles.com/simtel/simtel20/MSDOS/SCREEN/GRABB394.ZIP)
  - v3.95: [Great Hits 1994](https://archive.org/details/greathits1994) → UTIL/_GRABBER.EXE
  - [v3.96](http://cd.textfiles.com/simtel/simtel0595/DISC1/SCREEN/GRABB396.ZIP)
  - [v3.97](http://cd.textfiles.com/megarom/megarom5/UTILITY/SCREEN/GRABB397.ZIP)
  - [v3.98](http://cd.textfiles.com/swextrav8/swextrav8-1/all/grabb398.zip)
  - [v6.01](https://discmaster.textfiles.com/browse/29621/ibm0030-0039/ibm0038.tar/ibm0038/GRAB6.ZIP)
  - Additional links at [GRABBER/Alternative links](https://fileformats.archiveteam.org/wiki/GRABBER/Alternative_links).
- [deark](https://entropymine.com/deark/)

The GRABBER distribution (at least v3.87+) includes utilities for converting to common formats such as [GIF](../g/gif.md) and [PCX](../p/pcx.md).

## Related formats

None recorded yet.

## Technical specification

What the ArchiveTeam wiki says:

### Discussion

Some of the registered versions have major version number 5 or 6 (or 4, apparently), though they aren't necessarily newer than the 3.x shareware versions. This is mentioned in, for example, the REGISTER.DOC file from the 3.98 distribution.

GRABBER may require a fairly accurate DOS implementation and PC emulator. The technical requirements differ by version of GRABBER, and are not well understood.

Some versions work in [DOSBox-X](https://fileformats.archiveteam.org/wiki/DOSBox-X), but others don't; though it might be possible to configure DOSBox-X such that they do. For best results, a full PC emulator such as [86Box](https://fileformats.archiveteam.org/wiki/86Box), running actual [MS-DOS](https://fileformats.archiveteam.org/wiki/MS-DOS), is suggested. Using only virtualization (e.g., [VMware Player](https://fileformats.archiveteam.org/wiki/VMware_Player) or [VirtualBox](https://fileformats.archiveteam.org/wiki/VirtualBox)) might not work as well as using an emulator.

Curiously, one of the sample files sometimes found with v2.10, INNARDS.COM, is an image of part of a hex dump of what looks like an older (lost or unreleased) version of GRABBER.COM. It contains the strings "`GRABBER Ver. 2.0`" and "`Copyright (C) 1987 by Gerald A. Monroe`". The sample files themselves appear to be identical or nearly identical to those that could be made by v2.10.

### Version history

The file structure of the generated files evolved over time, so it would be nice to know the release order and dates. Unfortunately, GRABBER's version numbers are not in chronological order (except within a major version). And no version history documentation has been found. And few of the registered versions are available for analysis.

As a starting point, here's a list of versions, ordered by the copyright year embedded in the generated files.

| Date | Fmt | Versions |  |  |
|---|---|---|---|---|
| (none) | COM | 2.10-2.20 |  |  |
| 1988 | COM | 3.0-3.2 |  |  |
| 1989 | COM | 3.2K-3.35 | 4.0-4.03 |  |
| 1990 | EXE | 3.50?-3.60 |  | 6.01-6.20 |
| 1991 | EXE | 3.70-3.93 | 5.50-5.52 | 6.30-6.32 |
| 1992 | EXE | 3.94 |  | 6.40-6.50 |
| 1993 | EXE | 3.96 | 5.60 | 6.60 |
| 1994 | EXE | 3.97 |  |  |
| 1995 | EXE | 3.98 |  |  |

### Format details

#### Default save filename

The default save filename for v2.10 to v3.00 is "SCREEN_A.COM", "SCREEN_B.COM", etc. For v3.20 to 3.35, it's "SCREEN00.COM", "SCREEN01.COM", etc. For v3.60 to 3.96, it's "SCREEN00.EXE", "SCREEN01.EXE", etc. Later versions try to derive a name from the running program, or "MSDOS00.EXE"... if there isn't one, or "SCREEN00.EXE"... as a last resort.

#### Compression

Several different compression schemes are used for the image data in generated files. (The information below is incomplete.)

| Versions | Modes | Compression scheme |
|---|---|---|
| All known COM-based formats | all | Uncompressed. |
| v3.60 | CGA | Compression involves converting the data to a stream of compression "units". Each unit is either a literal byte, or a run of identical bytes encoded in two bytes: one for the length, then one for the value. Before every set of 8 units is a "flags" byte whose bits tell the unit types, lowest bit first, where 1 is a run (like in [LZSS](https://fileformats.archiveteam.org/wiki/LZSS_(Haruhiko_Okumura))). If the number of units is a multiple of 8, an extra flags byte appears at the end of data. |
| v3.60, 6.01-6.20 | text | Same underlying scheme as v3.60-CGA. The foreground and attributes are compressed independently, in that order. Between them is an uncompressed 6-byte marker: `0x00 0x00 'R' 'G' 0x00 0x00`. |
| 3.70-3.xx, 5.50-5.xx, 6.30-6.xx | CGA, text | [PCX](../p/pcx.md)-style compression. |
| 3.70-3.xx, 5.50-5.xx, 6.30-6.xx | EGA/VGA | [PCPaint](../p/pcpaint-pic.md)-style compression. |

#### Format details - v3.70+

Files made by GRABBER 3.70+, and equivalent 5.x and 6.x versions, evidently contain a 10- or 11-byte "marker", followed by a "descriptor" structure that can help to decode the payload image.

| Marker | Versions | Remarks |
|---|---|---|
| `47 52 37 32 34 36 34 36 33 30` | 3.70-3.74, 5.50-5.60, 6.30-6.60 | ASCII "`GR72464630`". |
| `47 35 27 f1 53 90 bc 13 04 d4` | 3.77 | Starts with "`G5`". |
| `47 35 8b f1 53 90 bc 13 04 d4 d6` | 3.80-3.87 |  |
| `47 35 8b f1 53 85 c7 13 04 d4 d6` | 3.90 |  |
| `47 35 8b f1 53 85 c7 13 04 b5 f1` | 3.91-3.98 |  |

Some guesses about the descriptor format:

| Offset | Size | Description |
|---|---|---|
| 0 | 2 | Two bytes that seem to identify the video mode. The first is (hex) 11 for CGA, 33 for text, 44 for EGA/VGA with 2 or 16 colors in planes and 55 for 256 colors; the second is the BIOS mode (deark) |
| 2 | 16 | Palette information -- depends on the video mode. For 16-color EGA/VGA, this is an indirect palette referring to the palette contained later in the file, or (rarely?) to the default palette. |
| 19 | 2 | Width, in pixels or characters |
| 21 | 2 | Height |
| 36 | 2 | Absolute file position of the compressed pixel (or character) data. If the file contains a direct palette, it seems to always start 768 bytes before the pixel data. |

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/GRABBER>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GRABBER), CC0
- [deark: `modules/grabber.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/grabber.c)
- [dexvert: `src/format/image/grabber.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/grabber.js)
