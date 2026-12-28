---
id: nintendo-3ds-bimg
name: "Nintendo eShop thumbnail (BIMG)"
also_known_as: ["BIMG"]
kinds: ["raster", "texture"]
extensions: ["bimg"]
mime_types: []
platforms: ["Nintendo 3DS"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Nintendo eShop thumbnail (BIMG)

A small picture for the Nintendo 3DS. The program that reads it calls it the thumbnail format for films in the console's online shop.

## How to recognise it

There is no signature. The first and the third number are 0, and the second plus 32 gives the size of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Nintendo/plugin_nintendo/Images/Bimg.cs) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2: Bimg.cs](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Nintendo/plugin_nintendo/Images/Bimg.cs) and [BimgSupport.cs](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Nintendo/plugin_nintendo/Images/BimgSupport.cs): the header and the list of pixel forms

## Samples

None recorded yet.

## Original software

Not found. The films of the console's online shop were not found on archive.org.

## Related formats

- [Nintendo 3DS CTPK](../n/nintendo-3ds-ctpk.md): the usual textures of the console
- [Nintendo BCLIM / BFLIM](../n/nintendo-bclim-bflim.md): another single picture of the console
- [Nintendo 3DS icon file (SMDH)](../n/nintendo-3ds-smdh.md): explains the order of the pixels

## Technical specification

Numbers have the low byte first. The header has 32 bytes.

| Offset | Size | Content |
|---|---|---|
| 00h | 4 | 0 |
| 04h | 4 | size of the pixels in bytes |
| 08h | 4 | 0 |
| 0Ch | 4 | pixel form |
| 10h | 2 | width |
| 12h | 2 | height |
| 14h | 12 | three numbers whose meaning isn't known |

The pixel forms:

| Number | Form |
|---|---|
| 0 | 8 bits each of red, green, blue and opacity |
| 1 | 8 bits each of red, green and blue |
| 2 | 5, 5, 5 and 1 bits of red, green, blue and opacity |
| 3 | 5, 6 and 5 bits of red, green and blue |
| 4 | 4 bits each of red, green, blue and opacity |
| 5 | 8 bits of grey and 8 of opacity |
| 6 | 8 bits of red and 8 of green |
| 7 | 8 bits of grey |
| 8 | 8 bits of opacity |
| 9 | 4 bits of grey and 4 of opacity |
| 10 | 4 bits of grey |
| 11 | 4 bits of opacity |
| 12 | ETC1 |
| 13 | ETC1 with 4 bits of opacity |

The pixels start at 20h, in the tile order of the console: tiles of 8 by 8 pixels, with a Z pattern inside.

## Open questions and notes

No other reader was found among the tools checked for this collection.

## Sources

- Date: no source
- [Kuriimu2: Bimg.cs](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Nintendo/plugin_nintendo/Images/Bimg.cs)
- [BimgSupport.cs](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Nintendo/plugin_nintendo/Images/BimgSupport.cs)
