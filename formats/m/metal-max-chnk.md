---
id: metal-max-chnk
name: "CHNK texture (Metal Max 3)"
also_known_as: []
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Cattle Call"]
first_released: "<=2010"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# CHNK texture (Metal Max 3)

The textures of the role-playing game Metal Max 3 on the Nintendo DS. The file is a list of sections, each of which can be packed. They hold the texture formats of the console.

## How to recognise it

Begins with the text `CHNK`, and at offset 8 stands a name such as `TXIF`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Kadokawa/plugin_cattle_call/Images/Chnk.cs) (Windows, Linux, macOS) | shows and exports the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Chnk.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Kadokawa/plugin_cattle_call/Images/Chnk.cs) and [`ChnkSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Kadokawa/plugin_cattle_call/Images/ChnkSupport.cs): the only reader found

## Samples

None recorded yet.

## Original software

- [Metal Max 3](https://archive.org/details/metal-max-3) (Nintendo DS game). Changed copy: made for the Wii U, with changed brightness; no unchanged copy was found

It was not opened for this page.

## Related formats

- [F3XT texture (Metal Max 4)](../m/metal-max-f3xt.md): the texture of the next game
- [Nintendo DS NCGR / NCLR / NSCR](../n/nintendo-ds-ncgr-nclr-nscr.md): Nintendo's own files for the DS

## Technical specification

Numbers have the low byte first. Every section is:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `CHNK` |
| 0x04 | 4 | size after unpacking, or 0 if the section isn't packed |
| 0x08 | 4 | name of the section |
| 0x0C | 4 | size of the data that follows |

The data is packed with one of the methods of Nintendo's consoles, which its first byte names.

- `TXIF`: about the picture. Two numbers of 2 bytes that aren't known, size of the pixels, size of the extra table, size of the palette (4 bytes each), width, height, number of pictures and one more number (2 bytes each)
- `TXIM`: the pixels. There can be several of them
- `TXPL`: the palette, 2 bytes for a colour: from the top one free bit, 5 bits of blue, 5 of green, 5 of red
- `TX4I`: the extra table of the block format

The format isn't written down. It follows from the size: bits for a pixel = size of the pixels × 8 / stored width / height, where the stored width is the next power of two.

| Bits | Colours in the palette | Pixels |
|---|---|---|
| 2 | 4 | index |
| 4 | 16 | index |
| 8 | 8 | index in the low 3 bits, alpha in the high 5 |
| 8 | 32 | index in the low 5 bits, alpha in the high 3 |
| 8 | 256 | index |
| 16 | none | the colour itself. The reader takes red from the top 5 bits, then green, blue, and alpha from the lowest bit |

In a byte with several pixels the lowest bits are the left pixel.

With a `TX4I` section the picture is made of blocks of 4 × 4 pixels. A block has 4 bytes in `TXIM`, 2 bits for a pixel, lowest first. Its 2 bytes in `TX4I` say where its colours are: the low 14 bits × 4 is the offset in bytes in the palette. The top two bits are the mode:

| Mode | Index 2 | Index 3 |
|---|---|---|
| 0 | third colour of the palette | transparent |
| 1 | halfway between the first two | transparent |
| 2 | third colour | fourth colour |
| 3 | 5/8 of the first and 3/8 of the second | 3/8 of the first and 5/8 of the second |

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia, Metal Max 3](https://en.wikipedia.org/wiki/Metal_Max_3): the game came out in 2010
- [Kuriimu2, `Chnk.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Kadokawa/plugin_cattle_call/Images/Chnk.cs)
- [`ChnkSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Kadokawa/plugin_cattle_call/Images/ChnkSupport.cs)
