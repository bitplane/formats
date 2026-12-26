---
id: zx-spectrum-tape
name: "ZX Spectrum tape file (TAP, TZX)"
also_known_as: ["TZX", "ZX Tape", "CDT"]
kinds: ["document, catalogue or container"]
extensions: ["tap", "tzx", "blk", "cdt"]
mime_types: []
platforms: ["ZX Spectrum", "Amstrad CPC"]
developers: ["Tomaz Kac", "Martijn van der Heide", "Ramsoft"]
first_released: "<=1998"
date_basis: "sourced limit: TZX 1.13 is of 2 November 1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# ZX Spectrum tape file (TAP, TZX)

A cassette for the ZX Spectrum home computer as a file. Games mostly show a loading screen, which lies on the tape as a picture block. TZX can also hold scans of the cassette cover as GIF or JPEG.

## How to recognise it

A TZX file begins with `ZXTape!` and the byte 0x1A. TAP has no signature. A file with a program saved in the usual way begins with the bytes 0x13 0x00 0x00.

## Versions and variants

| Format | Content |
|---|---|
| TAP, also `.blk` | The bytes of the blocks. Described with the emulator Z80 and used by many others |
| TAP of the emulator Warajevo | The same with pointers between the blocks, packed blocks and sound samples |
| TZX | Blocks with their timing, for tapes with loaders of their own, and more kinds of blocks |
| `.cdt` | TZX for the Amstrad CPC |

## What opens it

| Program | What it does |
|---|---|
| [libspectrum](https://github.com/speccytools/libspectrum/blob/0518d5c559bc71580300e2089376ac5d56df5d56/tzx_read.c) | Library of the emulator Fuse. Reads TAP and TZX, but doesn't look into picture blocks |
| [tzxtools](https://github.com/shred/tzxtools/blob/3a9ac9f897840a597618ebe9019b1e2aab69a6f6/tzxlib/tzxblocks.py) | Python programs that list, take out and change blocks |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TZX specification, version 1.13 with later changes](https://github.com/zxtoolkit/ramsoft-archive/blob/122e7e1ea5e3c172d667b5170877a76b170852ef/mirror/www.ramsoft.bbk.org/tzxform.html) by Ramsoft, in a mirror of the site that is gone
- The Sinclair FAQ, [File formats](https://rk.nvg.ntnu.no/sinclair/faq/fileform.html): both kinds of TAP

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [SCR (ZX Spectrum)](../s/scr-zx-spectrum.md): format of the screens.
- [ZX Spectrum snapshot (SNA)](../z/zx-spectrum-sna.md), [ZX Spectrum snapshot (Z80)](../z/zx-spectrum-z80.md): snapshots, which a TZX file can hold.

## Technical specification

Numbers are low byte first.

**TAP.** Blocks follow each other without a header:

| Bytes | Content |
|---|---|
| 2 | length of what follows |
| 1 | 0 for the head of a file, 255 for its data |
| n | the bytes |
| 1 | all bytes so far, with the 0 or 255, combined with exclusive or |

The head of a file has 17 bytes:

| Offset | Bytes | Content |
|---|---|---|
| 0 | 1 | 0 = program, 1 = table of numbers, 2 = table of characters, 3 = bytes |
| 1 | 10 | name, filled with spaces |
| 11 | 2 | length of the data |
| 13 | 2 | for bytes: address in memory |
| 15 | 2 | for bytes: 32768 |

A picture saved with `SCREEN$` is a file of kind 3 with address 16384 and length 6912. Its data is a [screen](../s/scr-zx-spectrum.md). Many games load their screen in another way, so a missing head doesn't mean that there is no picture.

**Warajevo TAP.** The file begins with pointers to the first and the last block, 4 bytes each, and four bytes 0xFF. A block has pointers to the one before and the one after it, a length of 2 bytes, the 0 or 255, and the data. Length 65535 marks a packed block and 65534 sound samples.

**TZX.** Ten bytes: `ZXTape!`, 0x1A, high and low part of the version. Then blocks, each with one byte for its kind:

| Kind | Content |
|---|---|
| 0x10 | block at usual speed: pause in milliseconds (2 bytes), length (2 bytes), data as in TAP |
| 0x11 to 0x19 | blocks with timing, tones, samples |
| 0x20 to 0x2B | pauses, groups, loops, jumps |
| 0x30 to 0x33 | text, archive info, kinds of computer |
| 0x34 | settings of an emulator |
| 0x35 | custom data, see below |
| 0x40 | snapshot: 0 = Z80, 1 = SNA, length in 3 bytes, data |
| 0x4B | tape in the Kansas City way |
| 0x5A | left over where two files were joined. The next 9 bytes are skipped |

A block 0x35 has a name of 16 characters, filled with spaces, a length of 4 bytes and the data. Two names stand for pictures:

| Name | Data |
|---|---|
| `Spectrum Screen` | length of a description (1 byte), the description, colour of the border (1 byte), 6912 bytes of screen. Without a description it is the loading screen |
| `Picture` | 0 = GIF or 1 = JPEG (1 byte), length of a description (1 byte), the description, the picture file. Without a description it is the cover of the cassette |

`ZX-Edit document` holds text with graphics from the program ZX-Editor.

## Open questions and notes

- In the specification's table for `Picture`, both one-byte fields have the offset 0x14. The second must be 0x15.
- The specification was at first kept by Tomaz Kac, then by Martijn van der Heide and then by Ramsoft. Kinds 0x18, 0x19, 0x2B and 0x4B are not in the version read here. They are from tzxtools.
- Newer copies of the specification, on World of Spectrum, could not be opened.
- Still to find: date of TAP and of the first TZX
- Still to find: samples with picture blocks

## Sources

- [TZX specification](https://github.com/zxtoolkit/ramsoft-archive/blob/122e7e1ea5e3c172d667b5170877a76b170852ef/mirror/www.ramsoft.bbk.org/tzxform.html)
- [File formats](https://rk.nvg.ntnu.no/sinclair/faq/fileform.html)
- [libspectrum, tzx_read.c](https://github.com/speccytools/libspectrum/blob/0518d5c559bc71580300e2089376ac5d56df5d56/tzx_read.c)
- [libspectrum, tap.c](https://github.com/speccytools/libspectrum/blob/0518d5c559bc71580300e2089376ac5d56df5d56/tap.c)
- [tzxtools, tzxblocks.py](https://github.com/shred/tzxtools/blob/3a9ac9f897840a597618ebe9019b1e2aab69a6f6/tzxlib/tzxblocks.py)
