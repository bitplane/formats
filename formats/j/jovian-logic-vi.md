---
id: jovian-logic-vi
name: "Jovian Logic VI"
also_known_as: []
kinds: ["raster"]
extensions: ["vi"]
mime_types: []
platforms: []
developers: ["Jovian Logic"]
first_released: "<=1988"
date_basis: "sourced"
registry_ids:
  just_solve: "Jovian Logic VI"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["jovianLogicVI"]
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# Jovian Logic VI

Jovian Logic VI (or Jovian VI) is a raster image format associated with Jovian Logic video capture boards (maybe the "VIA" models in particular?). It is difficult to find any authoritative information about it.

It appears to be a relatively simple uncompressed format, with a 16-byte header. It supports truecolor, grayscale, and paletted images.

## How to recognise it

Files apparently begin with the ASCII signature "`VI`".

Names other tools give it: `Jovian Logic VI bitmap`, `deark: jovianvi`, `Jovian VI :vi:`.

## Versions and variants

No versions are known. Eight picture types are; see the table below.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: marked experimental, from reverse engineering; unknown picture types refused |
| XnView | named in its format list, depth unknown |
| pv (run by dexvert, dos) | another old program |
| Image Alchemy | reads it, according to dexvert and the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No published description was found. The layout below was worked out by deark's author.

## Samples

- [dexvert samples: jovianLogicVI](https://sembiance.com/fileFormatSamples/image/jovianLogicVI/)

## Original software

Jovian Logic's own capture software was not found.

## Related formats

None recorded yet.

## Technical specification

What the ArchiveTeam wiki says:

### Format details

This information is based on reverse engineering and guesswork. It may not be correct.

Multi-byte integers are little-endian. Offsets are in bytes, from the beginning of the file.

| Offset | Length | Field | Details |
|---|---|---|---|
| 0 | 2 | signature | Always 0x56 0x49 (ASCII "VI") |
| 2 | 1 | image_type |  0x10 = RGB, 16 bits/pixel (R5-G6-B5) 0x11 = RGB, 24 bits/pixel 0x20 = grayscale, 4 bits/pixel 0x21 = grayscale, 6 bits/pixel 0x22 = grayscale, 8 bits/pixel 0x23 = grayscale, 1 bit/pixel 0x30 = palette color, 8 bits/pixel 0x31 = palette color, 4 bits/pixel |
| 3 | 2 | width | Image width in pixels |
| 5 | 2 | height | Image height in pixels |
| 7 | 2 | ? | Unknown purpose. Can be 0. |
| 9 | 1 | pal_code |  0 = Palette entries have 6 bits/sample (18-bit color) nonzero = Palette entries have 8 bits/sample (24-bit color) |
| 10 | 1 | pal_first_index | Index of the first palette entry stored in the file (typically 0) |
| 11 | 1 | pal_length | Number of palette entries stored in the file. 0 means 256. |
| 12 | 2 | pal_offset | Offset of the palette data |
| 14 | 2 | image_offset | Offset of the image data |
| pal_offset | pal_length×3 | palette_data | Only present for paletted images. |
| image_offset |  | image_data | Pixels are in left-to-right, top-to-bottom order. Rows are padded to the next byte boundary. In deark, 6-bit grey takes one byte per pixel, 24-bit pixels are red, green, blue, and 16-bit pixels have the low byte first and red in the highest bits. |

## Open questions and notes

- The purpose of bytes 7–8 is unknown.
- The date limit (1988) comes from the ArchiveTeam wiki.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Jovian_Logic_VI>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Jovian_Logic_VI), CC0
- [deark: `modules/jovianvi.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/jovianvi.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 230
- [dexvert: `src/format/image/jovianLogicVI.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/jovianLogicVI.js)
