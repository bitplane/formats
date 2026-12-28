---
id: nippon-ichi-btx
name: "BTX texture (Yuusha Shisu)"
also_known_as: ["Death of a Hero"]
kinds: ["texture"]
extensions: ["btx"]
mime_types: []
platforms: ["PlayStation Vita"]
developers: ["Nippon Ichi Software"]
first_released: "<=2016"
date_basis: "sourced limit: the year of the game"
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

# BTX texture (Yuusha Shisu)

The textures of the game Yuusha Shisu (Death of a Hero) on the PlayStation Vita. One file is one named picture.

## How to recognise it

Begins with the text `btx` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/NipponIchiSoftware/plugin_yuusha_shisu/Images/BTX.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `BTX.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/NipponIchiSoftware/plugin_yuusha_shisu/Images/BTX.cs) and [`BtxSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/NipponIchiSoftware/plugin_yuusha_shisu/Images/BtxSupport.cs): the only reader found

## Samples

None recorded yet.

## Original software

The game was not found on archive.org, only [scans of its cover, card and leaflet](https://archive.org/details/yuusha-shisu) (Nippon Ichi Software, February 2016, PlayStation Vita).

## Related formats

- [187 Ride or Die BTX texture](../r/ride-or-die-btx.md): another format with this ending

## Technical specification

Numbers have 4 bytes, low byte first, except where said.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `btx` and zero |
| 0x04 | 4 | number of colours |
| 0x08 | 2 + 2 | width, height |
| 0x0C | 4 | not known |
| 0x10 | 1 | format |
| 0x11 | 1 | order of the pixels: 1 is the mixed order of the graphics chip |
| 0x12 | 1 | number of mipmaps, without the picture itself |
| 0x13 | 5 | not known |
| 0x18 | 4 | where the pixels are |
| 0x1C | 4 | not known |
| 0x20 | 4 | where the palette is |
| 0x24 | 4 | where the name is, with a zero at the end |

Format 0 is 32 bits (red, green, blue, alpha), 1 is 24 bits (blue, green, red), 5 is 8 bits with a palette of colours of 4 bytes (red, green, blue, alpha). The palette goes up to the end of the file.

## Open questions and notes

- The reader takes each mipmap as twice as wide and high as the one before. That looks like a slip.

## Sources

- Date: [scans of the game's cover](https://archive.org/details/yuusha-shisu), dated 25 February 2016. The format may be older
- [Kuriimu2, `BTX.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/NipponIchiSoftware/plugin_yuusha_shisu/Images/BTX.cs)
- [`BtxSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/NipponIchiSoftware/plugin_yuusha_shisu/Images/BtxSupport.cs)
