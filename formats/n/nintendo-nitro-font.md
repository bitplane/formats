---
id: nintendo-nitro-font
name: "Nintendo DS font (NFTR)"
also_known_as: ["Nitro font", "NFTR"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["nftr"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Nintendo"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Nintendo DS font (NFTR)

Fonts in games for the Nintendo DS. The file is a chain of blocks: letters as small pictures, their widths, and tables that lead from a character code to a picture. Nintendo's later consoles have fonts of the same build.

## How to recognise it

`RTFN`: the four letters `NFTR` stand backwards, as the low byte comes first.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Tinke](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/Fonts/Fonts/NFTR.cs) (C#, Windows) | shows, saves and changes them |
| [NintyFont](https://github.com/hadashisora/NintyFont/blob/38af9468c2cd7f0d920fc822844d48590cc05037/readme.md) (C++) | edits them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Tinke: `NFTR.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/Fonts/Fonts/NFTR.cs), source of a reader and writer
- [NintyFont: folder `formats`](https://github.com/hadashisora/NintyFont/tree/38af9468c2cd7f0d920fc822844d48590cc05037/formats), source of another reader

## Samples

None recorded yet.

## Original software

- [New Super Mario Bros.](https://archive.org/details/new-super-mario-bros._202408) (Nintendo, 2006, Nintendo DS)
- [Picross 3D, demo](https://archive.org/details/picross-3-d-y-6-ue-01-00) (Nintendo, Nintendo DS), American

The sources name no game, so it isn't known whether these have such files. None of them was opened for this page.

## Related formats

- [Nintendo Wii font (BRFNT)](../n/nintendo-revolution-font.md): the same for the Wii

## Technical specification

From both sources. Numbers have the low byte first. The names of the blocks also stand backwards in the file.

**Header:** `NFTR`, a mark for the byte order (`FF FE`), 2 bytes version, 4 bytes length of the file, 2 bytes place of the first block, 2 bytes number of blocks.

Every block begins with its name and its length, 4 bytes each. Places that point to a block lead 8 bytes behind its start.

**`FINF`**, the font

| Offset | Size | Meaning |
|---|---|---|
| 8 | 1 | kind |
| 9 | 1 | height of a line |
| 10 | 2 | picture for missing characters |
| 12 | 3 | widths for characters without an entry |
| 15 | 1 | encoding |
| 16 | 4 | place of the pictures |
| 20 | 4 | place of the widths |
| 24 | 4 | place of the first table of codes |
| 28 | 4 | height, width, rows above the baseline, not used. Only in newer files |

**`CGLP`**, the pictures

| Offset | Size | Meaning |
|---|---|---|
| 8 | 1 | width of a cell |
| 9 | 1 | height |
| 10 | 2 | bytes for each cell |
| 12 | 1 | rows to the baseline |
| 13 | 1 | largest width of a character |
| 14 | 1 | bits for each pixel |
| 15 | 1 | flags; Tinke takes them as the way the cells are turned |
| 16 | | cells |

Pixels follow each other without gaps, rows from the top, the highest bit first.

**`CWDH`**, the widths: first and last picture, 2 bytes each, place of the next such block, 4 bytes, and for each picture three bytes: space on the left (signed), width of the picture, how far to move on.

**`CMAP`**, a table of codes: first and last code, 2 bytes each, the kind, 2 bytes, 2 bytes not used, and the place of the next table, 4 bytes, or 0.

| Kind | What follows |
|---|---|
| 0 | the picture of the first code; the others follow in order |
| 1 | a picture for each code |
| 2 | a count, then pairs of code and picture |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Tinke: `NFTR.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/Fonts/Fonts/NFTR.cs)
- [NintyFont: folder `formats`](https://github.com/hadashisora/NintyFont/tree/38af9468c2cd7f0d920fc822844d48590cc05037/formats)
