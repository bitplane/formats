---
id: lotus-screencam
name: "Lotus ScreenCam"
also_known_as: ["ScreenCam", "SCM", "SCMOV"]
kinds: ["video", "animation"]
extensions: ["scm"]
mime_types: []
platforms: ["Windows"]
developers: ["Lotus Development"]
first_released: "<=1998"
date_basis: "sourced limit: the year of the Windows 95 edition; version 1.1 is older"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "developer"]
---

# Lotus ScreenCam

A recording of the screen under Windows with sound. It holds the drawing commands that programs gave to Windows, so a player has to carry them out again.

## How to recognise it

The byte 0x80 and the text `SCMOVv` at the start, followed by a version such as `2.1`.

## Versions and variants

- Versions 1.0, 2.0, 2.1, 3.0 and 3.1

## What opens it

| Program | What it does |
|---|---|
| [dexvert](https://github.com/Sembiance/dexvert) | converts it, by drawing with Windows functions |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- dexvert, [`screenCamVideo.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2avi/screenCamVideo/screenCamVideo.txt): description with all commands, with a reader beside it whose file says it was written by an AI program

## Samples

None recorded yet.

## Original software

- [Lotus ScreenCam for Windows 95](https://archive.org/details/Lotus_ScreenCam_for_Windows_95_Windows_95_Only_T14991_1998) (1998)
- [Lotus ScreenCam 1.1](https://archive.org/details/lotus-screencam-11): image of a floppy disk

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Times are in milliseconds.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 7 | 0x80, `SCMOVv` |
| 7 | 4 | version as text, 0 |
| 11 | 3 | not used |
| 14 | 2 | flags, 5 or 7. Bit 1: with sound |
| 16 | 4 | place of the list |
| 20 | 4 | size of the list |
| 24 | 4 | length |
| 28 | 2 | 1 before version 3, then 0 |
| 30 | 2 | width |
| 32 | 2 | height |
| 34 | 2 | as at 28 |
| 36 | 2 | code page of Windows, or 0 |
| 38 | 2 | as at 28 |
| 40 | 520 | unknown |

**List:** entries of 22 bytes with kind (2), number (4), place (4), size (4), start (4) and length in time (4).

| Kind | Meaning |
| --- | --- |
| 1 | describes a piece of the screen |
| 2 | describes a piece of sound |
| 3 | commands for the state at the start |
| 4 | commands with times |
| 5 | sound |
| 13 | old small picture |
| 14, 26 | notes about the film and about a piece |
| 21 | small picture, a BMP file |

**Piece of the screen** (102 bytes): width at 46, height at 48, bits of a pixel at 60 (2 each), number of the entry with kind 3 at 78, of the one with kind 4 at 82, of the small picture at 86 (4 each).

**Commands** come in packets: time (4), size (2), commands. The state goes on from one packet to the next. A command is a byte. If its highest bit is 1, a second byte says how often the command follows, each time with its own data.

**Numbers in commands** have several forms:

- U: a byte, or 0xFF and 2 bytes. S: the same, signed
- P (point), E (size), Q (x, y, width, height) and C (colour) store the difference to the last one of their kind. A first byte with the highest bit 1 takes one of 128 stored differences. Else its bits tell which bytes of the difference follow, and it is stored at a place worked out from it

**Pictures** (commands 0x42 to 0x46) are loaded in blocks. A block is a byte from 0x80 on for one of 128 stored blocks, or a size (2, high byte first) and the block. In a block a byte t below 0x80 is followed by t bytes to copy, and a higher one by a byte that is written t − 128 times. Without another packing each row is stored as the difference to the row before, byte by byte.

**Drawing commands** 0x00 to 0x4A are functions of Windows GDI, for example 0x00 to 0x08 copies of pictures, 0x09 and 0x0A text, 0x0B to 0x17 lines and shapes, 0x18 to 0x23 settings, 0x24 to 0x2E pens and brushes, 0x2F a font, 0x33 colours, 0x34 to 0x37, 0x47 and 0x48 areas, 0x38 to 0x3A and 0x4A the pointer. 0x3B empties all stores.

**Piece of sound** (20 bytes): samples in a second at 6, bits at 8, channels at 10 (2 each), packing at 12 (`NONE` or 0 for plain, 1 for ADPCM), number of the entry with kind 5 at 16 (4). The ADPCM has blocks of 256 bytes: first value (2), step (1), a byte, and 252 bytes with two samples each, high half first.

## Open questions and notes

- This rests on one description. No search for a second one was made.
- The page leaves out how the stored differences are numbered and the data of each command. The description has both.

## Sources

- Date: [archive.org](https://archive.org/details/Lotus_ScreenCam_for_Windows_95_Windows_95_Only_T14991_1998) gives 1998 for the edition for Windows 95
- [`screenCamVideo.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2avi/screenCamVideo/screenCamVideo.txt)
