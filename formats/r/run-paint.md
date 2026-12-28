---
id: run-paint
name: "RUN Paint"
also_known_as: []
kinds: ["raster"]
extensions: ["rpm", "rph", "rpo"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["RUN Magazine"]
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: "RUN Paint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["runPaint"]
opened_by: "open tool"
status: researched
needs: []
---

# RUN Paint

Pictures from RUN Paint, a drawing program for the Commodore 64. RUN, a magazine, first released it on a disk in the fall of 1988 and printed it in March 1989.

## How to recognise it

There is no signature. RECOIL knows the files by extension and length:

| Extension | Length | Kind |
|---|---|---|
| `.rpm` | 10,006 bytes | 160×200, 16 colours |
| `.rph` | 9,026 bytes | 320×200, 16 colours |
| `.rpo` | 8,002 bytes | 320×200, two colours |

Names other tools give it: `Koala Paint`, `RunPaint Multicolor :rpm:`.

## Versions and variants

There are three kinds, one for each extension.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes all three |
| [abydos](http://snisurset.net/code/abydos/) | decodes the picture |
| view64 | used by dexvert to convert |
| XnView | lists `.rpm` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout of `.rpm`

- [RUN, issue 63](https://archive.org/details/run-magazine-63), March 1989, on archive.org
- [ReRUN, March/April 1989](https://archive.org/details/Re-Run_1989-04_IDG_Communications_US): the booklet of the disk, with the instructions for RUN Paint

## Samples

- [dexvert samples: runPaint](https://sembiance.com/fileFormatSamples/image/runPaint/)

## Original software

- [ReRUN disks](https://archive.org/details/run-magazine-rerun-disks): `rerun-1989-03-04.d64` is the disk of March and April 1989, which has RUN Paint

## Related formats

- [KoalaPainter](../k/koalapainter.md): `.rpm` has the same layout, with three more bytes at the end

## Technical specification

From RECOIL's source. All begin with 2 bytes that say where the file goes in memory.

| Byte in `.rpm` | What is there |
|---|---|
| 2 | bitmap, 8,000 bytes |
| 8,002 | colours for each cell of 8×8, 1,000 bytes |
| 9,002 | more colours, 1,000 bytes |
| 10,002 | background colour |

A `.rph` has the cell colours at byte 2 and the bitmap at byte 1,026. A `.rpo` has only the bitmap.

The C64 format list agrees on `.rpm`. The file is loaded to `$6000`, like one of [KoalaPainter](../k/koalapainter.md). The addresses in the list make 10,003 bytes, while RECOIL expects 10,006; what the last three hold isn't known. In `.rpm` two bits are a pixel: 00 the background, 01 the high half, 10 the low half, 11 the second set of colours. A `.rph` file has 9,026 bytes; the high half of a colour byte is for the set bits, the low half for the clear ones. A `.rpo` file has 8,002. In a `.rpo` picture RECOIL shows set bits black and clear bits white.

## Open questions and notes

None recorded yet.

## Sources

- Date: [ReRUN, March/April 1989](https://archive.org/details/Re-Run_1989-04_IDG_Communications_US): the editors say the program first came out on a disk in the fall of 1988
- <http://fileformats.archiveteam.org/wiki/RUN_Paint>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/RUN_Paint), CC0
- [dexvert: `src/format/image/runPaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/runPaint.js)
- [recoil: `recoil.fu` line 10838](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10838)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 393
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [RUN, issue 63](https://archive.org/details/run-magazine-63)
