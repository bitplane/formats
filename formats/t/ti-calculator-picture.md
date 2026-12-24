---
id: ti-calculator-picture
name: "TI calculator picture"
also_known_as: []
kinds: ["raster"]
extensions: ["73i", "82i", "83i", "85i", "86i", "89i", "92i", "8xi", "8ci", "8ca", "9xi", "v2i"]
mime_types: []
platforms: []
developers: ["Texas Instruments"]
first_released: "~1990"
date_basis: "estimate, with a sourced limit of >=1990"
registry_ids:
  just_solve: "TI picture file"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["tiCalc"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# TI calculator picture

A picture from a graphing calculator by Texas Instruments. Most have one bit for each pixel. The files are used to move pictures between a calculator and a computer.

## How to recognise it

The file starts with eight characters that name the model:

| Start | Extension |
|---|---|
| `**TI73**` | `.73i` |
| `**TI82**` | `.82i` |
| `**TI83**` | `.83i` |
| `**TI83F*` | `.8xi`, `.8ci`, `.8ca` |
| `**TI85**` | `.85i` |
| `**TI86**` | `.86i` |
| `**TI89**` | `.89i` |
| `**TI92**` | `.92i` |
| `**TI92P*` | `.9xi` |

Other kinds of data start in the same way. Files that end in `g` hold several items, which can include pictures.

Names other tools give it: `TI bitmap`, `Texas Instruments file format`.

## Versions and variants

| Models | Picture |
|---|---|
| TI-73, 82, 83, 83+ | 96x63 pixels (deark reads 95), no size in the file |
| TI-85, 86 | 128x63 pixels, no size in the file |
| TI-89, 92, 92+ | any size; the file gives it |
| `.8ci` | 265x165 pixels in 16 colours |
| `.8ca` | 133x83 pixels in 16-bit colour |

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | reads |
| deark | reads all of these, and pictures inside other files; no writing |
| XnView | named in its format list, depth unknown |
| tomsViewer (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TI Link Protocol Guide](http://merthsoft.com/linkguide/) by Tim Singer and Romain Liévin: for each model, the file format and the kinds of data

## Samples

- [ticalc.org archives](http://www.ticalc.org/pub/): look under the model, then basic, media and images

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Low byte first. The header has the model, three fixed bytes, a comment of 42 characters and the length of the data. Then comes the item: its kind, its name and its data. For the TI-83+ and similar models the data is a length and the pixels, eight in a byte, top line first. For the TI-92 the height and the width come before the pixels, high byte first. A set bit is black. The file ends with a checksum, which is the sum of the data bytes.

The length of the data is at 53 and the first item at 55. In an item, bytes 2 and 3 are the length of the data and byte 4 is the kind. The data begin 15 bytes into the item, or 17 for `**TI83F*`.

In `.8ca` files each pixel has 16 bits, 5-6-5 with red highest and the low byte first, and the bottom line comes first. A line is filled up to 4 bytes, and the pixels begin 3 bytes into the data, not 2. From the guide and [deark: `modules/tivariable.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/tivariable.c).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/TI-81>
- [dexvert: `src/format/image/tiCalc.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/tiCalc.js)
- [deark: `modules/tivariable.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/tivariable.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 437
- <http://merthsoft.com/linkguide/ti83+/fformat.html>
- <http://merthsoft.com/linkguide/ti83+/vars.html>
- <http://merthsoft.com/linkguide/ti85/vars.html>
- <http://merthsoft.com/linkguide/ti92/vars.html>
- [ArchiveTeam wiki: TI picture file](https://fileformats.archiveteam.org/wiki/TI_picture_file), CC0
