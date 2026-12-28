---
id: nintendo-revolution-font
name: "Nintendo Wii font (BRFNT)"
also_known_as: ["RFNT", "Revolution font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["brfnt"]
mime_types: []
platforms: ["Wii"]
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
needs: ["date", "samples"]
---

# Nintendo Wii font (BRFNT)

Fonts in games and menus of the Nintendo Wii. The build is that of the [Nintendo DS font (NFTR)](../n/nintendo-nitro-font.md), but the letters are in textures for the graphics chip instead of small single pictures.

## How to recognise it

`RFNT`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NintyFont](https://github.com/hadashisora/NintyFont/blob/38af9468c2cd7f0d920fc822844d48590cc05037/readme.md) (C++) | edits them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NintyFont: folder `formats`](https://github.com/hadashisora/NintyFont/tree/38af9468c2cd7f0d920fc822844d48590cc05037/formats), source of a reader and writer

## Samples

None recorded yet.

## Original software

- [Mario Kart Wii](https://archive.org/details/mario-kart-wii-usa-en-fr-es_202406) (Nintendo, 2008, Wii), American
- [New Super Mario Bros. Wii](https://archive.org/details/new-super-mario-bros-wii_202509) (Nintendo, 2009, Wii), American
- [New Super Mario Bros. Wii](https://archive.org/details/smnp-01_202510) (Nintendo, Wii), European
- [Full Revolution SDK](https://archive.org/details/rvl_sdk): the development kit for the Wii, with the library NW4R. Nintendo did not publish it

None of them was opened for this page.

## Related formats

- [Nintendo DS font (NFTR)](../n/nintendo-nitro-font.md): the same for the Nintendo DS

## Technical specification

From the source of NintyFont. Numbers have the high byte first. Header, `FINF`, `CWDH` and `CMAP` have the same fields as in the [Nintendo DS font (NFTR)](../n/nintendo-nitro-font.md), and the names stand the right way round. The byte order mark is `FE FF` and the version 104 hex. The kind in `FINF` is 1.

**`TGLP`**, in place of `CGLP`

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `TGLP` and length |
| 8 | 1 | width of a cell |
| 9 | 1 | height |
| 10 | 1 | rows to the baseline |
| 11 | 1 | largest width of a character |
| 12 | 4 | bytes for each sheet |
| 16 | 2 | number of sheets |
| 18 | 2 | format of the texture, as in other files of the Wii |
| 20 | 2 | cells in a row |
| 22 | 2 | rows of cells |
| 24 | 2 | width of a sheet in pixels |
| 26 | 2 | height |
| 28 | 4 | place of the first sheet |

Cells stand from left to right and from top to bottom, with one empty pixel after each cell and each row of cells. After the last cell of a sheet the next sheet goes on.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [NintyFont: folder `formats`](https://github.com/hadashisora/NintyFont/tree/38af9468c2cd7f0d920fc822844d48590cc05037/formats)
