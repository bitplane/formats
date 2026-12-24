---
id: dark-ages-fnt
name: "Dark Ages FNT font"
also_known_as: ["FNT"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["Windows"]
developers: []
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

# Dark Ages FNT font

Two kinds of small fonts from the online game Dark Ages, one with Latin letters and one with Korean ones. Each letter is a bare bitmap with one bit per pixel.

## How to recognise it

There is no header. `eng00.fnt` and `eng01.fnt` have 1,128 bytes, `han00.fnt` to `han03.fnt` have 57,624.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [dalib](https://github.com/eriscorp/dalib) | library that reads the fonts; some commits (7 of 187) are marked as written with Claude |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [darkages-741-re, `fnt.md`](https://github.com/ewrogers/darkages-741-re/blob/ebb35fe397e0f0153c836690fa4e3a3a85107c5f/docs/file-formats/fnt.md): sizes and order of the letters; the repository has files for AI helpers (`CLAUDE.md`, `AGENTS.md`)
- [dalib, `FntFile.cs`](https://github.com/eriscorp/dalib/blob/e4dee8b67d7b4e54c3bea83b8a582d2b828cdaf9/DALib/Drawing/FntFile.cs): a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [EPF image (Nexus: The Kingdom of the Winds, Dark Ages)](../n/nexustk-epf.md): pictures of the same game

## Technical specification

A letter has one bit per pixel. Rows go from top to bottom, and the highest bit of a byte is the leftmost pixel. A 1 is drawn.

| Files | Letters | Bytes per letter |
|---|---|---|
| `eng00.fnt`, `eng01.fnt` | 94: the ASCII characters from `!` (0x21) to `~` (0x7E) | 12, one for each of 12 rows (8 × 12 pixels) |
| `han00.fnt` to `han03.fnt` | 2,401: the 2,350 Hangul syllables of code page 949 from `B0A1` to `C8FE`, then 51 single Korean letters from `A4A1` to `A4D3` | 24, two for each of 12 rows (16 × 12 pixels) |

dalib works out the bytes per row from the width of a letter, rounded up to whole bytes. The program that calls it has to give the width and the height.

## Open questions and notes

- darkages-741-re says that version 7.41 of the client still has the files but no longer draws with them.

## Sources

- Date: no source
- [darkages-741-re, `fnt.md`](https://github.com/ewrogers/darkages-741-re/blob/ebb35fe397e0f0153c836690fa4e3a3a85107c5f/docs/file-formats/fnt.md)
- [dalib, `FntFile.cs`](https://github.com/eriscorp/dalib/blob/e4dee8b67d7b4e54c3bea83b8a582d2b828cdaf9/DALib/Drawing/FntFile.cs)
