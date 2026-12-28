---
id: keyence-vk
name: "Keyence VK"
also_known_as: ["VK3", "VK4", "VK6", "VK7"]
kinds: ["scientific or geospatial"]
extensions: ["vk3", "vk4", "vk6", "vk7"]
mime_types: []
platforms: ["Windows"]
developers: ["Keyence"]
first_released: "<=2015"
date_basis: "sourced limit: Gwyddion's news list, which says when its reader for VK4 was added"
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

# Keyence VK

Measurements from the VK laser microscopes by Keyence. A file holds the heights, the brightness of the laser light and colour photos of the same place.

## How to recognise it

| Start | Form |
|---|---|
| `VK3_`, `VK4_` | the plain form. Bytes 8 to 11 are zero |
| `VK6`, `VK7` | a small picture and a ZIP archive |

## Versions and variants

VK4 has one more entry in its table of places than VK3. VK6 and VK7 files are a wrapping: the archive holds a file `Vk4File` in the plain form, and more files beside it.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads all four |
| [SurfaceTopography](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/VK.py) | reads all four. Part of its code was written with an AI assistant |
| [surfalize](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/vk.py) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [keyence.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/keyence.c), Gwyddion's reader, in a copy of its source on GitHub
- [VK.py](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/VK.py), the reader of SurfaceTopography
- [Extracting the data from the LCM vk4 formatted output file](https://www.osti.gov/servlets/purl/1419732) (PDF), James Wendelberger, Los Alamos National Laboratory, January 2018: how to read a VK4 file
- [Manual of the MultiFile Analyzer for the VK-X3000](https://protowiki.oasis.ucsb.edu/images/6/6d/Ref_Manual_Multifile_Analyzer_Software_VK-X3000-compressed.pdf) (PDF), Keyence: says which microscopes write `.vk4`, `.vk6` and `.vk7`

## Samples

None recorded yet.

## Original software

- [VK-X4000 viewer](https://www.keyence.com/support/software-activation/vk-x/vk-x4000/viewer/select.jsp) and [VK-X4000 analysis application](https://www.keyence.com/support/software-activation/vk-x/vk-x4000/analyzer/select.jsp): Keyence's pages for the present programs, for Windows. A region has to be chosen first; what follows wasn't seen

No copy of the older programs was found on archive.org.

## Related formats

- [Keyence ZON](../k/keyence-zon.md): a later format of the same maker
- [BMP](../b/bmp.md): the preview in VK6 and VK7 files

## Technical specification

From the first two readers above. Numbers are little-endian and 32 bits wide unless said otherwise.

**VK3 and VK4**: 4 bytes of signature, 4 bytes for the version of the writing library and 4 zero bytes. Then a table of places in the file, 0 for parts that are missing:

| Entry | Part |
|---|---|
| 1 | settings |
| 2, 3 | colour photo with laser light, colour photo |
| 4 to 6 | brightness, up to three pictures |
| 7 to 9 | heights, up to three pictures |
| 10 to 13 | small pictures: colour with laser, colour, brightness, height |
| 14 | how pictures were put together |
| 15, 16 | line measurement, line thickness |
| 17 | texts |
| 18 | not known. Only in VK4 |

**Settings** start with their size, then year, month, day, hour, minute, second and the difference to world time in minutes. Many numbers for the microscope follow. Three of them are needed for the picture: the width of a pixel, the height of a pixel and the height of one step, all in picometres. They are numbers 43, 44 and 45, with the size counted as number 1.

**A height or brightness picture**:

| Offset | Size | Contents |
|---|---|---|
| 0, 4 | 4 each | width and height |
| 8 | 4 | bits per pixel: 8, 16 or 32 |
| 12 | 4 | packing |
| 16 | 4 | number of bytes |
| 20, 24 | 4 each | lowest and highest value of the palette |
| 28 | 768 | palette |
| 796 | | pixels, row by row, unsigned |

**A colour photo** has a header of 20 bytes with the first five of these fields, then the pixels.

**VK6 and VK7**: 3 bytes of signature and the size of a BMP file, then the BMP file itself, then a ZIP archive. The size is the same number as in the BMP header.

## Open questions and notes

Gwyddion takes the width of the picture as one pixel less than the number of pixels, because that agrees with the maker's program. SurfaceTopography does not take one off.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [keyence.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/keyence.c)
- [VK.py](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/VK.py)
