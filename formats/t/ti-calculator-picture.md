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
- [Its chapter on the files of the TI-83+](https://merthsoft.com/linkguide/ti83+/fformat.html): header, items and checksum

## Samples

- [ticalc.org archives](http://www.ticalc.org/pub/): look under the model, then basic, media and images

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first, except where it says otherwise. The files of all models begin alike, with the model in 8 bytes. What follows depends on the group of models.

### TI-73, 82, 83 and 83+

The file, from the guide's chapter on the TI-83+:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | the model, see above |
| 8 | 3 | `1A 0A 00` |
| 11 | 42 | comment, ends with a zero byte or is filled with spaces |
| 53 | 2 | length n of all items, 57 less than the size of the file |
| 55 | n | one or more items |
| 55 + n | 2 | checksum: the lowest 16 bits of the sum of all bytes of the items |

An item:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 11, or 13 if the two bytes at 13 are there |
| 2 | 2 | length of the data |
| 4 | 1 | kind of data: 07 for a picture, 1A (hex) for a picture in 16-bit colour |
| 5 | 8 | name, filled with zeros |
| 13 | 1 | version, mostly 0 (only if the first number is 13) |
| 14 | 1 | 80h if the item lies in the calculator's archive, else 0 (as above) |
| 13 or 15 | 2 | length of the data again |
| 15 or 17 | | data |

deark doesn't look at the first number: it takes 17 for files that start with `**TI83F*` and 15 for the others.

The data is a length in 2 bytes and then the pixels, eight in a byte, the left one in the highest bit, top line first. A set bit is black. If the length is 21,945, it is a `.8ci` picture with 265 × 165 pixels of 4 bits, the left one in the high half of the byte. The file doesn't hold the colours; deark shows 16 greys.

In `.8ca` files each pixel has 16 bits, 5-6-5 with red highest and the low byte first, and the bottom line comes first. A line is filled up to 4 bytes, and the pixels begin 3 bytes into the data, not 2.

### TI-85 and 86

By deark, the head of 55 bytes is the same, but the items differ: after the kind of data (11 hex for a picture) comes the length of the name in 1 byte and then the name. In the TI-85 the name takes only as many bytes as that, in the TI-86 always 8. After it stand the length of the data again and the data: 2 bytes of length and 128 × 63 pixels, as above. Some TI-86 files have short names as in the TI-85.

### TI-89, 92 and 92+

By deark, the number of items stands at 58 in 2 bytes, and the list of items begins at 60 with 16 bytes for each. An item starts with the offset of its data in the file (4 bytes), and its kind is at 12 (10 hex for a picture). At that offset stand 4 bytes that deark skips, then a size, the height and the width, 2 bytes each with the high byte first, and the pixels, as above.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/TI-81>
- [dexvert: `src/format/image/tiCalc.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/tiCalc.js)
- [deark: `modules/tivariable.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/tivariable.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 437
- <http://merthsoft.com/linkguide/ti83+/vars.html>
- <http://merthsoft.com/linkguide/ti85/vars.html>
- <http://merthsoft.com/linkguide/ti92/vars.html>
- [ArchiveTeam wiki: TI picture file](https://fileformats.archiveteam.org/wiki/TI_picture_file), CC0
- [TI Link Protocol Guide: files of the TI-83+](https://merthsoft.com/linkguide/ti83+/fformat.html)
