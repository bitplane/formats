---
id: spike-chunsoft-srd
name: "SRD texture container (Danganronpa)"
also_known_as: ["SRDV", "SRDI", "STX", "SpFt"]
kinds: ["texture", "game graphics, sprite or bitmap font"]
extensions: ["srd", "srdv", "srdi", "stx"]
mime_types: []
platforms: ["PlayStation Vita", "PlayStation 4", "Windows"]
developers: ["Spike Chunsoft"]
first_released: "<=2017"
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

# SRD texture container (Danganronpa)

The graphics container of Danganronpa V3: Killing Harmony. The `.srd` file holds a chain of blocks that describe textures, models and fonts. The pixels are in a second file with the same name and the ending `.srdv`.

## How to recognise it

Begins with the text `$CFH`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/SpikeChunsoft/plugin_spike_chunsoft/Images/Srd.cs) (Windows, Linux, macOS) | shows, exports and replaces the textures |
| [Tools for Danganronpa V3](https://github.com/wdominik/danganronpa-v3-tools) (Windows, Linux, macOS) | reads and writes the container and its fonts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Tools for Danganronpa V3, description of the formats](https://github.com/wdominik/danganronpa-v3-tools/blob/bc804ee633f703184ada831dceea4a2878403657/docs/binary-formats.md): chapters 8 and 9
- [Kuriimu2, `Srd.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/SpikeChunsoft/plugin_spike_chunsoft/Images/Srd.cs) and [`SrdSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/SpikeChunsoft/plugin_spike_chunsoft/Images/SrdSupport.cs)

## Samples

None recorded yet.

## Original software

- [Demo of Danganronpa V3: Killing Harmony](https://store.steampowered.com/app/589120/), Windows, free at Steam
- [Danganronpa V3: Killing Harmony](https://store.steampowered.com/app/567640), Windows, for sale at Steam

## Related formats

- [SHTX texture (Shade, Danganronpa)](../s/shade-shtx.md): textures of another Danganronpa game

## Technical specification

Every block begins on a multiple of 16 and has a head of 16 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | name |
| 0x04 | 4 | size of the data, high byte first |
| 0x08 | 4 | size of the blocks inside, high byte first |
| 0x0C | 4 | 1 for `$CFH`, else 0, high byte first |

The data comes next, filled up to a multiple of 16, and then the blocks inside, filled up in the same way. Inside the data numbers have the low byte first.

A `$TXR` block is a texture. Its data:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | not known |
| 0x04 | 2 | lowest bit 1: the pixels are in plain order. 0: in the mixed order of the graphics chip of the Vita |
| 0x06 | 2 + 2 | width, height |
| 0x0A | 2 | length of a row |
| 0x0C | 1 | format |
| 0x0D | 3 | not known, 1 for a palette, number of the palette |

Formats: 0x0F is DXT1, 0x11 is DXT5, 0x14 is BC5, 0x16 is BC4, 0x1C is BC7.

Inside it is a `$RSI` block that says where the pixels are:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 3 | not known |
| 0x03 | 1 | number of entries (the mipmaps with the picture itself) |
| 0x04 | 2 | another number of entries, used if it isn't 0 |
| 0x06 | 2 | size of an entry, used if the next number is 0 |
| 0x08 | 2 | size of an entry |
| 0x0C | 4 | where the names are, from the start of this data |
| 0x10 | | the entries |

An entry begins with a place and a size, 4 bytes each. The top 3 bits of the place name the file: 0x20000000 is `.srdi` and 0x40000000 is `.srdv`. The other bits are the offset in it. The entries of mipmaps have 16 bytes.

**Fonts.** A font is a texture whose `$RSI` block holds a table that begins with `SpFt`, between the entries and the names. All its places count from `SpFt`, and its numbers have 4 bytes, low byte first:

| Offset | Meaning |
|---|---|
| 0x04 | 6 |
| 0x08 | number of characters the bit table covers |
| 0x0C | length of the name of the font, and where it is (UTF-16) |
| 0x14 | number of glyphs, and where the glyph table is |
| 0x1C | where the bit table is, mostly 0x2C |
| 0x20 | where the index table is |
| 0x24 | not known |
| 0x28 | where a list of four places is, all of the name |

The bit table has one bit for each Unicode number, lowest bit first. A 1 means that the font has the character. The index table has a number of 4 bytes for every 32 characters: the glyph of the first character present in this group. The others follow in order.

A glyph has 8 bytes: 3 bytes for x and y in the texture (12 bits each, x in the low ones), width, height, and three signed numbers for the space on the left, on the right and in height.

## Open questions and notes

- The description covers what fonts need. Models are in blocks `$VTX`, `$TRE` and `$TXI` that it only names.
- Kuriimu2 masks the place of the pixels with 24 bits, the description with 29.

## Sources

- Date: [Wikipedia, Danganronpa V3: Killing Harmony](https://en.wikipedia.org/wiki/Danganronpa_V3:_Killing_Harmony): the game came out in 2017
- [Tools for Danganronpa V3, description of the formats](https://github.com/wdominik/danganronpa-v3-tools/blob/bc804ee633f703184ada831dceea4a2878403657/docs/binary-formats.md)
- [Kuriimu2, `Srd.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/SpikeChunsoft/plugin_spike_chunsoft/Images/Srd.cs)
- [`SrdSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/SpikeChunsoft/plugin_spike_chunsoft/Images/SrdSupport.cs)
