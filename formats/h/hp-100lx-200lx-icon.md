---
id: hp-100lx-200lx-icon
name: "HP 100LX/200LX icon"
also_known_as: []
kinds: ["icon or cursor"]
extensions: ["icn", "xbg"]
mime_types: []
platforms: []
developers: []
first_released: "~1993"
date_basis: "sourced"
registry_ids:
  just_solve: "HP 100LX/200LX icon"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hpPalmtopIcon"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# HP 100LX/200LX icon

The HP 100LX and HP 200LX palmtop computers used a custom icon format, with filename extension .ICN.

## How to recognise it

A file begins with bytes `01 00 01 00`.

Assuming dimensions of 44×32 pixels, the next four bytes are `2C 00 20 00`, and the file is exactly 200 bytes in size.

Names other tools give it: `deark: hpicn`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| deark | decodes the picture: two-tone picture after an 8-byte header |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [deark](https://entropymine.com/deark/)

## Documentation

### More links

- [HP 200LX](https://en.wikipedia.org/wiki/HP_200LX)
- [dexvert samples](https://sembiance.com/fileFormatSamples/image/hpPalmtopIcon)

## Samples

- <http://cd.textfiles.com/20mnn/PALMTOP/WINICO.ZIP>
- [Themes for the X-Finder GUI on the HP 200LX Palmtop PC](http://www.angelfire.com/ego/palmtop/)
- [dexvert samples: hpPalmtopIcon](https://sembiance.com/fileFormatSamples/image/hpPalmtopIcon/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

We did not find much documentation about this format, but the examples we've seen use a simple uncompressed bi-level format, with an 8-byte header. The image dimensions are stored in the header, but they are probably always 44×32.

### Format details

[This information is based on analysis of a small number of files, and may be incorrect.]

Multi-byte integers are little-endian.

| Offset | Length | Field | Observed values | Details |
|---|---|---|---|---|
| 0 | 4 | ? | hex: 10 00 10 00 |  |
| 4 | 2 | width | usually 44 | Image width in pixels |
| 6 | 2 | height | usually 32 | Image height in pixels |
| 8 |  | image_data |  | Pixels are in left-to-right, top-to-bottom order. 8 pixels per byte, most significant bit first, white is 0. Rows are padded to the next byte boundary. |

### Editors' notes

The packages at the "Themes for the X-Finder GUI" site listed above also contain some .XBG files, which use the same format as .ICN, but are larger in image size, and are intended to be used as wallpaper/background images instead of icons. We haven't found any other information about XBG files, but this suggests that ICN may just be a subformat of some other format.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/HP_100LX/200LX_icon>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HP_100LX/200LX_icon), CC0
- [dexvert: `src/format/image/hpPalmtopIcon.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/hpPalmtopIcon.js)
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
