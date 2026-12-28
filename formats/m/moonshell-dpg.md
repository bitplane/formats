---
id: moonshell-dpg
name: "MoonShell DPG"
also_known_as: ["DPG"]
kinds: ["video"]
extensions: ["dpg"]
mime_types: []
platforms: ["Nintendo DS"]
developers: []
first_released: "<=2006"
date_basis: "sourced limit: the source code of a changed MoonShell of 28 December 2006"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation", "developer"]
---

# MoonShell DPG

A film for the player MoonShell on the Nintendo DS. Sound and pictures lie one after the other in the file as plain streams.

## How to recognise it

`DPG0` to `DPG4` at the start.

## Versions and variants

- DPG0 and DPG1: without a list of places to start from
- DPG2 and DPG3: with this list
- DPG4: also with a small picture

## What opens it

| Program | What it does |
|---|---|
| [dpgv4](https://github.com/pawel-slowik/dpgv4) | makes DPG4 files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- PNGCrushCS, [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Dpg/SPEC.md): description
- dpg4x, [DPG](https://dpg4x.sourceforge.net/dpg.html): description of the older versions

## Samples

None recorded yet.

## Original software

- [MoonShell 2.10](https://archive.org/details/Moonshell-V2_10), Nintendo DS, February 2010: the player
- [MoonShell for the EZ-Flash IV](https://archive.org/details/EZ4Moonshell), 2006, with `dpgtools.7z`, tools that make the files
- [MoonShell 1.51 for the EZ-Flash V, source code](https://archive.org/details/ez5moonshell151src), December 2006
- [DPG for X 2.3.3.0](https://archive.org/details/dpg4x-2.3.3.0_setup), Windows, 2013: a later converter that is free

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `DPG0` to `DPG4` |
| 4 | 4 | number of pictures |
| 8 | 4 | pictures in a second × 256 |
| 12 | 4 | samples in a second |
| 16 | 4 | sound: 0 MPEG Layer II, 1 GSM, 2 GSM with two channels, 3 Ogg Vorbis |
| 20 | 4 | place of the sound |
| 24 | 4 | its size |
| 28 | 4 | place of the pictures |
| 32 | 4 | their size |

**DPG1:** colours on the screen (4) at 36. Some files leave it out and have the sound there.

**From DPG2 on:** place (4) at 36 and size (4) at 40 of the list, colours on the screen (4) at 44. The colours are 0 for 15 bits, 1 for 18, 2 for 21 and 3 for 24.

**DPG4:** `THM0` at 48, and from 52 on 98,304 bytes with a picture of 256 × 192 pixels. Each pixel has 2 bytes with red in the lowest 5 bits, then green, then blue. The highest bit is 1.

**List:** number of a picture (4) and its place in the picture data (4).

The pictures are a stream in MPEG-1 video (ISO/IEC 11172-2).

## Open questions and notes

- The description says that another source has the numbers for the sound the other way round, and that two programs agree on those above.

## Sources

- Date: [ez5moonshell151src at archive.org](https://archive.org/details/ez5moonshell151src)
- [`SPEC.md`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Video/Formats/Dpg/SPEC.md)
- [DPG](https://dpg4x.sourceforge.net/dpg.html)
