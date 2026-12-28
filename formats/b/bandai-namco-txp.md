---
id: bandai-namco-txp
name: "Bandai Namco TXP texture package (NSTP, VTXP)"
also_known_as: ["NSTP", "VTXP"]
kinds: ["texture"]
extensions: ["txp"]
mime_types: []
platforms: ["Nintendo Switch", "PlayStation Vita"]
developers: ["Bandai Namco Entertainment"]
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

# Bandai Namco TXP texture package (NSTP, VTXP)

A file with one or more named textures, used in games by Bandai Namco. The letters at the start tell the console: `VTXP` for the PlayStation Vita and `NSTP` for the Nintendo Switch. Both have the same frame, but the entries and the pixels follow the console.

## How to recognise it

Begins with the text `VTXP` or `NSTP`. The file can also be packed as a whole, and then the text comes a few bytes later.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/BandaiNamco/plugin_bandai_namco/Images/Nstp.cs) (Windows, Linux, macOS) | shows, exports and replaces the pictures of both kinds |
| [Scarlet](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/VTXP.cs) (Windows) | converts VTXP to PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Nstp.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/BandaiNamco/plugin_bandai_namco/Images/Nstp.cs) and [`Vtxp.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/BandaiNamco/plugin_bandai_namco/Images/Vtxp.cs): the two kinds
- [Scarlet, `VTXP.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/VTXP.cs): a second reader for the Vita. It has the same fields

## Samples

None recorded yet.

## Original software

None found. The reader used here doesn't name the games. In December 2026 archive.org was searched for Sword Art Online games of the maker for the PlayStation Vita, but the file list of the one found shows no `.txp` file.

## Related formats

- [PlayStation GXT (Vita)](../p/playstation-gxt.md): Sony's own texture file for the Vita, with the same format numbers
- [Nintendo Switch BNTX](../n/nintendo-switch-bntx.md): Nintendo's own texture file for the Switch

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `NSTP` or `VTXP` |
| 0x04 | 4 | version, 0x10000 |
| 0x08 | 4 | number of pictures |
| 0x0C | 4 | where a table with checksums of the names begins: for each picture a CRC-32 and the number of the picture, 4 bytes each |
| 0x10 | 16 | filler |
| 0x20 | 32 for each picture | the entries |

All offsets count from the start of the file.

| Offset in the entry | VTXP (Vita) | NSTP (Switch) |
|---|---|---|
| 0x00 | where the name is, ending with a zero | the same |
| 0x04 | size of the data, with the palette | size of the data |
| 0x08 | where the palette is, or 0 | where the pixels are |
| 0x0C | where the pixels are | format |
| 0x10 | format | width, height (2 bytes each) |
| 0x14 | width, height (2 bytes each) | mipmaps, order of the pixels (1 byte each), 2 not known |
| 0x18 | mipmaps, order of the pixels (1 byte each), 6 not known | 8 not known |

Order of the pixels: on the Vita 0 is row by row and 2 is the mixed order of the graphics chip, where the bits of x and y take turns. On the Switch 0 is row by row and 1 is the block order of its chip.

Formats of the Switch:

| Format | Pixels |
|---|---|
| 1 | 8 bits of grey |
| 4 | 16 bits: from the top 1 of alpha, 5 of red, 5 of green, 5 of blue |
| 5 | 16 bits: from the top 4 each of alpha, red, green, blue |
| 6 | 32 bits, in the file blue, green, red, alpha |
| 7 | 32 bits, in the file red, green, blue, alpha |

On the Vita the format is a number of the graphics chip: 0x0C...... is 32 bits, 0x95...... has a palette of 256 colours, 0x94...... one of 16. The low 16 bits give the order of the four parts of a colour. The palette fills the space from its own offset to that of the pixels.

## Open questions and notes

- The endings `.txp` of other makers belong to other formats.

## Sources

- Date: no source
- [Kuriimu2, `Nstp.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/BandaiNamco/plugin_bandai_namco/Images/Nstp.cs)
- [`Vtxp.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/BandaiNamco/plugin_bandai_namco/Images/Vtxp.cs)
- [Scarlet, `VTXP.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/VTXP.cs)
