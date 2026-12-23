---
id: vitec
name: "VITec"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["vitec", "vit"]
mime_types: []
platforms: []
developers: []
first_released: "~1992?"
date_basis: "sourced"
registry_ids:
  just_solve: "VITec"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["vitec"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# VITec

VITec image format, or VITec format, is a raster graphics format associated with VITec ELT (Electronic Light Table), an image processing application designed for use with geospatial data.

VITec ELT seems to have been owned by a number of different corporations and subsidiaries over the years, including GDE Systems, VITec Imaging, Tracor, and BAE Systems. It is unclear what relationship it has with [VITEC](https://www.vitec.com/), the current owner of the vitec.com domain name.

## How to recognise it

Some or all files begin with bytes `00 5b 07 20`, most likely followed by `00 00 00 2c`.

Names other tools give it: `VITec image format bitmap`, `deark: vitec`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark (C, open source) | decodes the picture: decodes grey and three-colour images; deark warns the module is "experimental" and "based on reverse engineering"; tiled files not covered |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: real sample files; one sample; same limits; no outside check claimed |
| XnView | named in its format list, depth unknown |
| imageAlchemy (run by dexvert, dos) | another old program |

PNGCrushCS says its layout came from: real sample files.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy)
- [deark](https://entropymine.com/deark/)

## Documentation

### More links

- [VITec Imaging website (1998 archive)](https://web.archive.org/web/19980613015528/<http://www.vitec.com/default.htm)>
  - [VITec ELT Application Kit / Programmer's Guide](https://web.archive.org/web/19980613015652/<http://www.vitec.com/docs/apptools.ps)>

## Samples

- [dexvert samples: vitec](https://sembiance.com/fileFormatSamples/image/vitec/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Discussion

We have not found any specifications for the format. It supports at least truecolor and grayscale images. It appears to be uncompressed, and Image Alchemy says that it can optionally be tiled.

The Programmer's Guide document in the Links section below mentions the VITec format a number of times, and indicates that the file extension is .vitec. The description of the OpenVITecFile function on page 4–7 might give some clues about what sort of information is stored in the file.

Some sources<http://filext.com/file-extension/VIT> call this format VITec scanner raster format, and say it is associated with VITec scanners. Although VITEC does make devices with features that could be called "scanning", we're not convinced that the VITec format really is associated with scanners.

### Format details

This is a partial decoding of the format, based on reverse engineering and guesswork.

Most fields are 4-byte big-endian integers. Fields not listed below are unknown, and are observed to have the value 0.

| Offset | Length | Field | Observed values | Details |
|---|---|---|---|---|
| 0 | 4 | signature | hex: 00 5b 07 20 |  |
| 4 | 4 | size1 | 44 | Size of this segment of the file, in bytes from the beginning of this field |
| 4+size1 | 4 | size2 | 68 | Size of this segment of the file, in bytes from the beginning of this field |
| 4+size1+4 | 4 | image_data_size |  | Image data size in bytes |
| 4+size1+24 | 4 | ? | 7 | Unknown |
| 4+size1+36 | 4 | width |  | Image width in pixels |
| 4+size1+40 | 4 | height |  | Image height in pixels |
| 4+size1+52 | 4 | ? | 1 for grayscale, 0 for RGB | Unknown |
| 4+size1+56 | 4 | num_samples | 1 for grayscale, 3 for RGB | Number of samples per pixel |
| 4+size1+size2 | image_data_size | image_data |  | A sequence of num_samples image planes. If applicable, planes are in the order red, green, blue. Each plane has height rows of width 8-bit samples. Each row is padded to the next multiple of 8 bytes. |

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/VITec>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/VITec), CC0
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Vitec`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Vitec)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 455
- [dexvert: `src/format/image/vitec.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/vitec.js)
