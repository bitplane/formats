---
id: birth-by-sleep-font
name: "Kingdom Hearts Birth by Sleep font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["inf", "cod", "mtx", "clu"]
mime_types: []
platforms: ["PlayStation Portable"]
developers: ["Square Enix"]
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
needs: ["date", "samples", "specification"]
---

# Kingdom Hearts Birth by Sleep font

The fonts of the PSP game Kingdom Hearts Birth by Sleep. Each font is four files with the same name inside an archive, `font.arc` or `fonten.arc`: measures, places of the characters, pixels and palettes. One picture holds two sets of characters at the same place, and the palette decides which of them is seen.

## How to recognise it

None of the four has a mark. The names tell: `.inf`, `.cod`, `.mtx` and `.clu`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenKh](https://github.com/OpenKh/OpenKh) | tools for the files of the series |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenKh: font archive](https://openkh.dev/bbs/font.html)
- OpenKh: [`FontInfo.cs`](https://github.com/OpenKh/OpenKh/blob/8623094673ff9bd1c685c34f1a6afd495f099326/OpenKh.Bbs/FontInfo.cs), [`FontCharacterInfo.cs`](https://github.com/OpenKh/OpenKh/blob/8623094673ff9bd1c685c34f1a6afd495f099326/OpenKh.Bbs/FontCharacterInfo.cs), [`FontIconInfo.cs`](https://github.com/OpenKh/OpenKh/blob/8623094673ff9bd1c685c34f1a6afd495f099326/OpenKh.Bbs/FontIconInfo.cs), [`FontsArc.cs`](https://github.com/OpenKh/OpenKh/blob/8623094673ff9bd1c685c34f1a6afd495f099326/OpenKh.Bbs/FontsArc.cs)

## Samples

None recorded yet.

## Original software

- [Kingdom Hearts Birth by Sleep](https://archive.org/details/kingdom-hearts-birth-by-sleep-usa-en-fr-es), Square Enix, September 2010, for the PlayStation Portable

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**INF, measures**, 8 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of characters |
| 2 | 2 | width of the picture |
| 4 | 2 | height |
| 6 | 1 | width of a character |
| 7 | 1 | height |

**COD, characters**, 8 bytes each:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | code |
| 2 | 2 | x in the picture |
| 4 | 2 | y |
| 6 | 1 | palette |
| 7 | 1 | true width of the character |

The game turns its text from Shift-JIS into codes of 2 bytes and looks for them here. A code can be there more than once.

**MTX, pixels.** 4 bits each, the low four bits being the left pixel. The picture is cut into blocks of 16 bytes × 8 rows, which are 32 × 8 pixels. The blocks follow each other from left to right, then from the top down. The file can end early, and what is missing is empty.

**CLU, palettes.** 1024 bytes: red, green, blue and opacity for each colour. A palette has 16 colours, and only the first two palettes seem to be in use.

**Icons.** The set `FontIcon`, for the signs of the buttons, is different. Its picture is 256 × 64 pixels with 8 bits each, in blocks of 16 × 8, and has one palette of 256 colours. The `.inf` starts with the number of icons (4 bytes). Each icon has 8 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | code |
| 2 | 4 × 1 | left, top, right, bottom |
| 6 | 2 | 0 |

## Open questions and notes

- The text of the documentation speaks of blocks of 32 × 16 pixels. The program works with 8 rows, and so does this page.
- The text leaves out the number of icons at the start, which the program reads.
- Text and program are from the same project.

## Sources

- Date: no source
- [OpenKh: font archive](https://openkh.dev/bbs/font.html)
- OpenKh, [`FontsArc.cs`](https://github.com/OpenKh/OpenKh/blob/8623094673ff9bd1c685c34f1a6afd495f099326/OpenKh.Bbs/FontsArc.cs)
- [`FontInfo.cs`](https://github.com/OpenKh/OpenKh/blob/8623094673ff9bd1c685c34f1a6afd495f099326/OpenKh.Bbs/FontInfo.cs)
- [`FontCharacterInfo.cs`](https://github.com/OpenKh/OpenKh/blob/8623094673ff9bd1c685c34f1a6afd495f099326/OpenKh.Bbs/FontCharacterInfo.cs)
- [`FontIconInfo.cs`](https://github.com/OpenKh/OpenKh/blob/8623094673ff9bd1c685c34f1a6afd495f099326/OpenKh.Bbs/FontIconInfo.cs)
