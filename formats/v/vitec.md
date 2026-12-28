---
id: vitec
name: "VITec"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["vitec", "vit"]
mime_types: []
platforms: []
developers: ["VITec"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1992"
registry_ids:
  just_solve: "VITec"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["vitec"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# VITec

Pictures from VITec ELT (Electronic Light Table), a program for looking at pictures of the ground, tied to places on the map. The program had several owners over the years, among them GDE Systems, Tracor and BAE Systems.

## How to recognise it

Some or all files begin with bytes `00 5b 07 20`, most likely followed by `00 00 00 2c`.

Names other tools give it: `VITec image format bitmap`, `deark: vitec`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | reads grey and three-colour pictures; its author calls the module experimental; tiled files are left out |
| PNGCrushCS | reads the same kinds; its layout was worked out from one sample |
| Image Alchemy (DOS) | old converter that dexvert runs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [VITec Imaging website (1998 archive)](https://web.archive.org/web/19980613015528/http://www.vitec.com/default.htm)
  - [VITec ELT Application Kit / Programmer's Guide](https://web.archive.org/web/19980613015652/http://www.vitec.com/docs/apptools.ps)

## Samples

- [dexvert samples: vitec](https://sembiance.com/fileFormatSamples/image/vitec/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

What the ArchiveTeam wiki says:

### Discussion

We have not found any specifications for the format. It supports at least truecolor and grayscale images. It appears to be uncompressed, and Image Alchemy says that it can optionally be tiled.

The Programmer's Guide document in the Links section below mentions the VITec format a number of times, and indicates that the file extension is .vitec. The description of the OpenVITecFile function on page 4–7 might give some clues about what sort of information is stored in the file.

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

- No description by the maker was found. What is known was worked out from files by the author of deark.
- The company VITEC, which makes video equipment, seems to have nothing to do with the format.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- <http://fileformats.archiveteam.org/wiki/VITec>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/VITec), CC0
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Vitec`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Vitec)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 455
- [dexvert: `src/format/image/vitec.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/vitec.js)
