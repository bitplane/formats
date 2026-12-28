---
id: bethesda-bsi-texture
name: "Bethesda BSI texture"
also_known_as: ["BSI"]
kinds: ["texture"]
extensions: ["bsi"]
mime_types: []
platforms: ["DOS"]
developers: ["Bethesda Softworks"]
first_released: "1996"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["bethesdaBSITexture"]
opened_by: "open tool"
status: researched
needs: []
---

# Bethesda BSI texture

A texture from games by Bethesda Softworks of the 1990s, such as The Elder Scrolls II: Daggerfall. The Elder Scrolls Adventures: Redguard keeps many of them in one file, named `TEXBSI.` and a number.

## How to recognise it

There are three starts: `IFHD`, `BSIF` and, as TrID found, `BHDR`. The extension is `.bsi`. A `TEXBSI` file begins with the name of its first picture instead.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `IFHD` | not found | Can have its own palette; can be packed by lines | [wuimg](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/bethesda.c) |
| `BSIF` | not found | No palette, never packed | as above |
| `BHDR` | not found | Starts with the picture header; not in wuimg | [TrID](https://mark0.net/soft-trid-e.html) |

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: plain and by-line packing; others refused |
| [3DFileTest by UESP](https://github.com/uesp/redguard-3dfiletest) | saves the pictures of a `TEXBSI` file as PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [wuimg: `bethesda.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/bethesda.c), a reader with notes on the layout

## Samples

- [dexvert samples: bethesdaBSITexture](https://sembiance.com/fileFormatSamples/image/bethesdaBSITexture/)

## Original software

- [The Elder Scrolls Adventures: Redguard, demo](https://archive.org/details/REDGUARDDemo), Bethesda Softworks, 1998, for DOS
- [The Elder Scrolls Adventures: Redguard](https://archive.org/details/TheElderScrollsAdventuresRedguardUSA), November 1998, two discs
- [The Elder Scrolls II: Daggerfall](https://archive.org/details/daggerfall_202001), 1996, for DOS

None of them was opened for this page.

## Related formats

- [GXA](../g/gxa-bethesda-softworks.md): another picture format by the same company

## Technical specification

The file is made of chunks with a four-letter name and a big-endian length, which counts only what follows it. The numbers inside are little-endian. The chunks come in this order:

| Chunk | Meaning |
|---|---|
| `BSIF` or `IFHD` | still picture (no data) or animated picture (44 bytes) |
| `BHDR` | header |
| `CMAP` | palette of 256 colours: red, green and blue. In Redguard only animated pictures have one |
| `DATA` | pixels |
| `END ` | end of the picture |

`BHDR` has 26 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 + 2 | shift in x and y |
| 4 | 2 + 2 | width and height |
| 8 | 1 | 1 if there is a palette |
| 9 | 1 | not known |
| 10 | 4 | 0 |
| 14 | 2 | number of frames |
| 16 | 2 | time for a frame in milliseconds |
| 18 | 4 | 0 |
| 22 | 2 | scale, in 1/256. 0 means 1 |
| 24 | 2 | how the pixels are kept: 0 plain, 4 with a table of rows |

**Pixels:** one byte each, rows from the top. In Redguard 0 is clear. With a table of rows, `DATA` begins with one place for each row of each frame (4 bytes each, first all rows of the first frame). The places count from the start of the data. A row has as many bytes as the picture is wide, and several frames can share a row.

**`TEXBSI` file of Redguard:** pictures one after the other, with nothing before the first. Each has a name of 9 bytes, filled up with 0, the size of its chunks (4 bytes, little-endian, without these 13 bytes), and the chunks. A name of nine 0 bytes ends the file.

## Open questions and notes

- wuimg takes the palette as values from 0 to 63, the two sources for Redguard as 0 to 255.
- What the header says about colours, times and scale comes from the notes of redguard-preservation alone, which were written with the help of an AI. The reader by UESP agrees on the chunks, the width, the height and the number of frames. For animated pictures it reads only a quarter of the table of rows, which looks like a slip.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Elder_Scrolls_II:_Daggerfall>
- [wuimg: `src/lib/bethesda.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/bethesda.c)
- [wuimg: `bethesda.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/bethesda.c)
- [`RedguardTexBsiFile.cpp`](https://github.com/uesp/redguard-3dfiletest/blob/749fc42e6f3c67606680dd0ab12c121e68bea1bf/3DFileTest/Common/RedguardTexBsiFile.cpp) by UESP
- [redguard-preservation: TEXBSI](https://github.com/michidk/redguard-preservation/blob/b1c4320a71a8ce021d78312de93f1445d7a2d9ac/docs/formats/TEXBSI.md)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Bethesda Image texture`
