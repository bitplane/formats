---
id: nintendo-bffnt
name: "Nintendo console font (BRFNT, BCFNT, BFFNT)"
also_known_as: ["RFNT", "CFNT", "FFNT", "BRFNA"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["bffnt", "bcfnt", "brfnt", "brfna"]
mime_types: []
platforms: ["Wii", "Nintendo 3DS", "Wii U", "Nintendo Switch"]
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
needs: ["date"]
---

# Nintendo console font (BRFNT, BCFNT, BFFNT)

The bitmap font of Nintendo's consoles from the Wii to the Switch. The glyphs stand in a grid of equal cells on one or more texture sheets. Three more sections give the measures of the font, the widths of each glyph and the way from a character code to a glyph.

## How to recognise it

Begins with `RFNT` (Wii), `CFNT` (3DS) or `FFNT` (all later ones). `RFNA` is a Wii font with packed sheets.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Switch Toolbox](https://github.com/KillzXGaming/Switch-Toolbox) (Windows) | shows and edits the font |
| [Kuriimu](https://github.com/IcySon55/Kuriimu) (Windows) | reads the fonts of the 3DS |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [BFFNT in kinnay's Nintendo file formats](https://github.com/kinnay/Nintendo-File-Formats/blob/67b9f0515c5bae2cedd8e38637a09852285ef940/src/libs/nw/bffnt.md)
- Switch Toolbox, [`BXFNT.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Font/BXFNT/BXFNT.cs), [`FINF.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Font/BXFNT/FINF.cs), [`TGLP.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Font/BXFNT/TGLP.cs), [`CWDH.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Font/BXFNT/CWDH.cs) and [`CMAP.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Font/BXFNT/CMAP.cs)
- Kuriimu, [`BCFNT.cs`](https://github.com/IcySon55/Kuriimu/blob/f670c2719affc1eaef8b4c40e40985881247acc7/src/Cetera/Font/BCFNT.cs) and [`BFFNT.cs`](https://github.com/IcySon55/Kuriimu/blob/f670c2719affc1eaef8b4c40e40985881247acc7/src/Cetera/Font/BFFNT.cs)

## Samples

- [CTR-SDK 11.6.1](https://archive.org/details/ctr-sdk_11_6_1): four `.bcfnt` fonts in `CTR-SDK/SDK/ctr_sdk/resources/shareddata/data/font`, such as `std/cbf_std.bcfnt`
- [Splatoon, unpacked](https://archive.org/details/splatoon_202511): `base files/content/Font/BmpFont_US.szs`, a packed archive with fonts by its name

## Original software

- [Mario Kart Wii](https://archive.org/details/mario-kart-wii-usa-en-fr-es_202406) (Nintendo, 2008, Wii), American
- [Splatoon](https://archive.org/details/splatoon_202511) (Nintendo, Wii U). Changed copy: unpacked; an unchanged full game was not found
- [Mario Kart 8 Deluxe, demo for shops](https://archive.org/details/mk8d-kiosk-demo) (Nintendo, Nintendo Switch)
- [Nintendo 3DS SDK, CTR-SDK 11.6.1](https://archive.org/details/ctr-sdk_11_6_1): the development kit that Nintendo gave to makers of games. Nintendo did not publish it

None of them was opened for this page.

## Related formats

- [Nintendo screen layout (BRLYT, BCLYT, BFLYT)](../n/nintendo-bflyt.md): the screens that use these fonts

## Technical specification

The byte order is that of the console: high byte first on the Wii and Wii U, low byte first on the 3DS and Switch. Places count from the start of the file, but a place that leads to a section points 8 bytes past its start, to the data after name and size.

**Header.** `CFNT` and `FFNT`: signature, 0xFEFF (2 bytes), size of the header (2), version (4), size of the file (4), number of sections (2), 2 unused bytes. `RFNT`: signature, 0xFEFF, version (2), size of the file (4), size of the header (2), number of sections (2).

Every section begins with a name of 4 letters and its size, 4 bytes, these 8 bytes included.

**`FINF`**, the font. Files of the Wii and the 3DS with a version below 0x04000000 have the older layout:

| Older: offset | Newer: offset | Size | Meaning |
|---|---|---|---|
| 0x08 | 0x08 | 1 | kind: 1 is glyphs, 2 texture, 3 packed texture |
| 0x1C | 0x09 | 1 | height |
| 0x1D | 0x0A | 1 | width |
| 0x1E | 0x0B | 1 | ascent: from the top to the baseline |
| 0x09 | 0x0C | 1 or 2 | height of a line of text |
| 0x0A | 0x0E | 2 | glyph for characters that are missing |
| 0x0C | 0x10 | 3 | widths for these: left, glyph, step |
| 0x0F | 0x13 | 1 | encoding: 0 UTF-8, 1 Unicode, 2 Shift JIS, 3 Windows 1252 |
| 0x10 | 0x14 | 4 | place of `TGLP` |
| 0x14 | 0x18 | 4 | place of the first `CWDH` |
| 0x18 | 0x1C | 4 | place of the first `CMAP` |

**`TGLP`**, the sheets:

| Older: offset | Newer: offset | Size | Meaning |
|---|---|---|---|
| 0x08 | 0x08 | 1 | width of a cell |
| 0x09 | 0x09 | 1 | height of a cell |
| 0x0A | 0x10 | 1 or 2 | place of the baseline |
| 0x0B | 0x0B | 1 | widest character |
| 0x0C | 0x0C | 4 | size of one sheet in bytes |
| 0x10 | 0x0A | 2 or 1 | number of sheets |
| 0x12 | 0x12 | 2 | format of the pixels |
| 0x14 | 0x14 | 2 | cells in a row |
| 0x16 | 0x16 | 2 | rows of cells |
| 0x18 | 0x18 | 2 | width of a sheet |
| 0x1A | 0x1A | 2 | height of a sheet |
| 0x1C | 0x1C | 4 | place of the pixels |

The sheets come one after the other. Glyphs count along the rows, from sheet to sheet. The cells have a gap of one pixel: the cell in column x begins at x × (width of a cell + 1) + 1, and the same goes for the rows. The formats are the numbers of the console's graphics chip. On the 3DS they are the numbers from 0 to 13 as in CTPK. On the Wii U 0 is 32 bits and 12 is BC4. In `RFNA` each sheet has its packed size in front (4 bytes) and is packed with Huffman codes.

**`CWDH`**, the widths: first glyph (2 bytes), last glyph (2), place of the next `CWDH` or 0 (4), then 3 bytes for each glyph: how far to move right before drawing (with sign), width of the glyph, and step to the next character.

**`CMAP`**, the characters: first code (2), last code (2), method (2), 2 unused bytes, place of the next `CMAP` or 0 (4), then the data. On the Switch the two codes have 4 bytes each.

- method 0: one number of 2 bytes, the glyph of the first code. The others follow in order
- method 1: a glyph of 2 bytes for each code from the first to the last. 0xFFFF means none
- method 2: the number of pairs (2 bytes), then pairs of a code and a glyph. On the Switch 2 unused bytes follow the number, the code has 4 bytes, and 2 unused bytes follow the glyph

Two more sections can appear: `KRNG` with distances for pairs of characters, and `GLGR` in front of `FINF` in fonts with packed sheets.

## Open questions and notes

- How `KRNG` is built isn't clear. The first document gives one list of codes and distances, and Switch Toolbox has a table of two levels that is switched off.
- The table for the older layout comes from Switch Toolbox and Kuriimu, which agree.

## Sources

- Date: no source
- [BFFNT in kinnay's Nintendo file formats](https://github.com/kinnay/Nintendo-File-Formats/blob/67b9f0515c5bae2cedd8e38637a09852285ef940/src/libs/nw/bffnt.md)
- [`BXFNT.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Font/BXFNT/BXFNT.cs)
- [`FINF.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Font/BXFNT/FINF.cs)
- [`TGLP.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Font/BXFNT/TGLP.cs)
- [`CWDH.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Font/BXFNT/CWDH.cs)
- [`CMAP.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Font/BXFNT/CMAP.cs)
- [`BCFNT.cs`](https://github.com/IcySon55/Kuriimu/blob/f670c2719affc1eaef8b4c40e40985881247acc7/src/Cetera/Font/BCFNT.cs)
- [`BFFNT.cs`](https://github.com/IcySon55/Kuriimu/blob/f670c2719affc1eaef8b4c40e40985881247acc7/src/Cetera/Font/BFFNT.cs)
