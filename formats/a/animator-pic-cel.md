---
id: animator-pic-cel
name: "Animator PIC/CEL"
also_known_as: []
kinds: ["raster"]
extensions: ["pic", "cel"]
mime_types: []
platforms: ["DOS"]
developers: ["Autodesk"]
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: "Animator PIC/CEL"
  pronom: ["x-fmt/223"]
  wikidata: ["Q51954279"]
  loc: []
  dexvert: ["animatorPICCEL"]
opened_by: "open tool"
status: researched
needs: []
---

# Animator PIC/CEL

Animator PIC/CEL refers to a raster graphics format associated with the original Autodesk Animator animation software for DOS. The same file format is used for both .PIC and .CEL files.

Note that the successor to Animator, Animator Pro, also used .PIC and .CEL files, but the formats are different. PIC files use [Animator Pro PIC](../a/animator-pro-pic.md) format, and CEL files use [FLC](https://fileformats.archiveteam.org/wiki/FLIC) format. It seems there are also versions of Animator [Pro] that use [GIF](../g/gif.md) as their "PIC" format.

## How to recognise it

Files start with `19 91`. The extension is `.pic` for whole screens and `.cel` for parts.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Autodesk Animator | 1989 | The original program for DOS | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Animator_PIC/CEL) |
| MSK | 1989 | A mask of 320 × 200 pixels, 1 bit each; 8,000 bytes with no header | [Autodesk's notes](http://www.textfiles.com/programming/FORMATS/autodesk.txt) |

PRONOM lists the format as [x-fmt/223](https://pronom.nationalarchives.gov.uk/x-fmt/223). Animator Pro replaced it with [another format](../a/animator-pro-pic.md).

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| deark | decodes the picture: the original Autodesk Animator kind, 256 colours, uncompressed |
| imageAlchemy (run by dexvert, dos) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- <https://github.com/AnimatorPro/Animator-Pro/downloads> → AnimatorAKA.zip - Animator A.K.A. v1.02 (DOS software) - At least uses this format for .CEL files.
- [Open source Animator Pro A.K.A.](https://github.com/AnimatorPro/Animator-Pro) - Seems to support the format in some way; see "pic_header" in [src/V/fli.h](https://github.com/AnimatorPro/Animator-Pro/blob/master/src/V/fli.h).
- [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy)
- [wuimg](https://codeberg.org/kaleido/wuimg)

## Documentation

- [Animator Pro File Formats](http://www.textfiles.com/programming/FORMATS/autodesk.txt), "PIC - Picture Files" and "Original Animator PIC Files" sections
- [Information from FileFormat.Info and Corion.net](https://www.fileformat.info/mirror/corion/index.htm#PIC)

### More links

- [Autodesk Animator](https://en.wikipedia.org/wiki/Autodesk_Animator)

## Samples

- [dexvert samples: animatorPICCEL](https://sembiance.com/fileFormatSamples/image/animatorPICCEL/)

## Original software

None recorded yet.

## Related formats

- [Animator Pro PIC](../a/animator-pro-pic.md) - Successor
- [FLIC](https://fileformats.archiveteam.org/wiki/FLIC) - The main format used by Animator
- [Chasm: The Rift sprites and floor tiles](../c/chasm-the-rift.md): a game whose `.cel` pictures have this layout. Its colour 255 is transparent

## Technical specification

From Autodesk's own notes. Numbers are little-endian.

- 32-byte header: `19 91`, width, height, left and top position (2 bytes each), bits per pixel (1 byte, always 8), compression (1 byte, always 0), length of the picture data (4 bytes)
- 768 bytes: 256 colours as red, green and blue, each from 0 to 63
- the pixels, one byte each, from the top left

A `.pic` file is always 320 × 200. A `.cel` file can have any size.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Animator_PIC/CEL>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Animator_PIC/CEL), CC0
- [dexvert: `src/format/image/animatorPICCEL.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/animatorPICCEL.js)
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- [Animator Pro file formats](http://www.textfiles.com/programming/FORMATS/autodesk.txt), Autodesk
