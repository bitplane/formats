---
id: atlus-tmx
name: "TMX texture (Atlus)"
also_known_as: ["TMX0"]
kinds: ["texture"]
extensions: ["tmx"]
mime_types: []
platforms: ["PlayStation 2", "PlayStation Portable"]
developers: ["Atlus"]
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

# TMX texture (Atlus)

The textures of games by Atlus on the PlayStation 2, such as Persona 3 and 4. The fields are close to the registers of the graphics chip of the console. It has nothing to do with the maps of the program Tiled, which also end in `.tmx`.

## How to recognise it

At offset 8 comes the text `TMX0`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Atlus/plugin_atlus/Image/Tmx.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture |
| [Scarlet](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/TMX.cs) (Windows) | converts to PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Tmx.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Atlus/plugin_atlus/Image/Tmx.cs) and [`TmxSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Atlus/plugin_atlus/Image/TmxSupport.cs)
- [Scarlet, `TMX.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/TMX.cs): by the person who first worked the format out

## Samples

None recorded yet.

## Original software

- [Persona 3, demo for shops](https://archive.org/details/ShinMegamiTenseiPersona3USATradeDemoSLUS28067), May 2007, for the PlayStation 2
- [Persona 4](https://archive.org/details/2008-atlus-shin-megami-tensei-persona-4-usa), 2008, for the PlayStation 2

None of them was opened for this page.

## Related formats

- [STEX texture (Atlus)](../a/atlus-stex.md): the textures of the same maker on the Nintendo 3DS

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | not known |
| 0x02 | 2 | number of the file |
| 0x04 | 4 | size of the file |
| 0x08 | 4 | `TMX0` |
| 0x0C | 5 | not known |
| 0x11 | 1 | format of the palette |
| 0x12 | 2 + 2 | width, height |
| 0x16 | 1 | format of the picture |
| 0x17 | 1 | number of smaller pictures after the first |
| 0x18 | 1 + 1 | values K and L for choosing a mipmap |
| 0x1A | 2 | repeat the texture or not |
| 0x1C | 4 + 4 | numbers of the texture and of the palette |
| 0x24 | 28 | comment |
| 0x40 | | palette, if there is one, then the pixels |

| Format | Pixels |
|---|---|
| 0x00 | 32 bits: red, green, blue, alpha |
| 0x01 | 24 bits: red, green, blue |
| 0x02 | 16 bits: from the top 1 of alpha, 5 of blue, 5 of green, 5 of red |
| 0x13 | 8 bits with a palette of 256 |
| 0x14 | 4 bits with a palette of 16. The low half of a byte is the left pixel |

The palette uses format 0 or 2. Alpha goes from 0 to 128. The colours of a palette of 256 are in the order of the console: in each group of 32 the second and the third 8 have changed places.

## Open questions and notes

- The two readers differ in the order of the bytes of pictures without a palette. The table follows Kuriimu2 for 32 bits and Scarlet for 24. For 32 bits Scarlet puts alpha first, and for 24 Kuriimu2 puts blue first.

## Sources

- Date: no source
- [Kuriimu2, `Tmx.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Atlus/plugin_atlus/Image/Tmx.cs)
- [`TmxSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Atlus/plugin_atlus/Image/TmxSupport.cs)
- [Scarlet, `TMX.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/TMX.cs)
