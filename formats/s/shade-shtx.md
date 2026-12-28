---
id: shade-shtx
name: "SHTX texture (Shade, Danganronpa)"
also_known_as: ["SHTXFS", "SHTXFF", "SHTXF4"]
kinds: ["texture"]
extensions: ["shtx", "btx"]
mime_types: []
platforms: ["Wii", "PlayStation Vita", "PlayStation Portable"]
developers: ["Shade"]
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

# SHTX texture (Shade, Danganronpa)

A small texture from games by the Japanese studio Shade, on the Wii and the PlayStation Vita. Danganronpa Another Episode uses it as well. Most files have a palette.

## How to recognise it

Begins with the text `SHTX`, mostly followed by `FS`, `FF` or `F4`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Shade/plugin_shade/Images/SHTX.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture, for the kinds with two letters |
| [Scarlet](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/SHTXFS.cs) (Windows) | converts `SHTXFS` and the plain `SHTX` to PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `SHTX.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Shade/plugin_shade/Images/SHTX.cs) and [`ShtxSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Shade/plugin_shade/Images/ShtxSupport.cs): three kinds
- [Scarlet, `SHTXFS.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/SHTXFS.cs) and [`SHTX.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/SHTX.cs): a second reader for `FS`, and the only one for the kind without letters
- [Strikers 2013 Documentation](https://github.com/obluda3/obluda3.github.io/blob/34f895fabff960c680854c8d758254b461e00dee/strikers/index.md#shtx), by obluda3: the header and the three kinds, and the name in full, "Shade Texture"

## Samples

None recorded yet.

## Original software

The files belong to games. Notes on the files of Inazuma Eleven GO Strikers 2013 for the Wii name SHTX as the main kind of texture in the game.

- [Inazuma Eleven GO Strikers 2013](https://archive.org/details/inazuma-eleven-go-strikers-2013-japan.-7z), Wii, Japan: the disc is `Inazuma Eleven Go - Strikers 2013 (Japan).7z`; the second file there is a patch with English textures by players
- [Inazuma Eleven Strikers](https://archive.org/details/inazuma-eleven-strikers-e), Wii, Europe: an earlier game of the series; whether it has the same files was not checked

## Related formats

None known.

## Technical specification

Numbers have two bytes, low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `SHTX` |
| 0x04 | 2 | kind |
| 0x06 | 2 | width |
| 0x08 | 2 | height |
| 0x0A | 1 + 1 | power of two of width and of height |
| 0x0C | | palette, if there is one, then the pixels |

| Kind | Palette | Pixels |
|---|---|---|
| `FF` | none | 32 bits: blue, green, red, alpha |
| `FS` | 256 colours, 1024 bytes | 8 bits |
| `F4` | 16 colours, 64 bytes, then 960 bytes that can hold other things | 4 bits |

A colour has 4 bytes. On the Wii they are blue, green, red, alpha, and on the Vita red, green, blue, alpha. Nothing in the file says which. Kuriimu2 asks the user.

The kind without letters has a header of 16 bytes: `SHTX`, width, height and 8 bytes that aren't known. It has a palette of 16 colours and pixels of 4 bits.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Kuriimu2, `SHTX.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Shade/plugin_shade/Images/SHTX.cs)
- [`ShtxSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Shade/plugin_shade/Images/ShtxSupport.cs)
- [Scarlet, `SHTXFS.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/SHTXFS.cs)
- [`SHTX.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/SHTX.cs)
- [Strikers 2013 Documentation](https://github.com/obluda3/obluda3.github.io/blob/34f895fabff960c680854c8d758254b461e00dee/strikers/index.md)
