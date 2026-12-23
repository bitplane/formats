---
id: animator-pro-pic
name: "Animator Pro PIC"
also_known_as: []
kinds: ["raster"]
extensions: ["pic", "msk"]
mime_types: []
platforms: ["DOS"]
developers: ["Autodesk"]
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "Animator Pro PIC"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Animator Pro PIC

Animator Pro PIC refers to a raster graphics format associated with the Autodesk Animator Pro animation software. It is not the same as the [PIC format](../a/animator-pic-cel.md) used by the original Autodesk Animator.

It's not clear which versions of Animator Pro used this format. Some of them appear to prefer [GIF](../g/gif.md) format.

## How to recognise it

The bytes at offset 4 are `00 95`. The first four bytes are the length of the file.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| PIC | 1991 | 8 bits per pixel, with a palette | [Autodesk's notes](http://www.textfiles.com/programming/FORMATS/autodesk.txt) |
| MSK | 1991 | A mask, 1 bit per pixel, no palette | as above |

## What opens it

| Program | What it does |
|---|---|
| Animator Pro itself (source released) | decodes the picture: the 1991 program's source is public |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Animator Pro File Formats](http://www.textfiles.com/programming/FORMATS/autodesk.txt), "PIC - Picture Files" and "Animator Pro PIC Files" sections
- [Information from FileFormat.Info and Corion.net](https://www.fileformat.info/mirror/corion/index.htm#PIC(PRO))

### More links

- [Autodesk Animator](https://en.wikipedia.org/wiki/Autodesk_Animator)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Animator PIC/CEL](../a/animator-pic-cel.md) - Predecessor
- [FLIC](https://fileformats.archiveteam.org/wiki/FLIC) - The main format used by Animator Pro

## Technical specification

From Autodesk's notes. Numbers are little-endian. The 64-byte header holds:

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | length of the file |
| 4 | 2 | `00 95` |
| 6 | 2 | width |
| 8 | 2 | height |
| 10 | 2 + 2 | position, if the picture was cut from a larger one |
| 14 | 4 | user value, normally 0 |
| 18 | 1 | bits per pixel: 8 or 1 |

Then come chunks: length (4 bytes, counting its own 6-byte header), type (2 bytes) and data. Type 0 is the palette: a 2-byte version and 256 colours of 3 bytes, each from 0 to 255. Type 1 is the picture, one byte per pixel. Type 2 is a mask, 8 pixels to a byte. Nothing is compressed.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Animator_Pro_PIC>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Animator_Pro_PIC), CC0
- <https://github.com/AnimatorPro/Animator-Pro>
- [Animator Pro file formats](http://www.textfiles.com/programming/FORMATS/autodesk.txt), Autodesk
