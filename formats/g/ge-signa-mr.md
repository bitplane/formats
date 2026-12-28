---
id: ge-signa-mr
name: "GE Signa MR image (3.x and 4.x)"
also_known_as: ["GE Signa 3X", "GE Signa 4X"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["MR"]
mime_types: []
platforms: ["Data General"]
developers: ["GE Medical Systems"]
first_released: "<=1993"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# GE Signa MR image (3.x and 4.x)

The picture file of General Electric's Signa magnetic resonance scanners with software 3.x and 4.x, made on a Data General computer. It has a header of fixed length and pixels that aren't packed. Version 5.x of the software went over to the quite different Genesis files.

## How to recognise it

There is no signature. ITK looks for the name of the plane (`AXIAL`, `SAGITTAL`, `CORONAL` or `OBLIQUE`) in the series header. A file with 256 × 256 pixels is 145,408 bytes long: 14,336 bytes of headers and 131,072 bytes of pixels.

## Versions and variants

No differences between 3.x and 4.x are described.

## What opens it

| Program | What it does |
|---|---|
| ITK | library; its reader is named `GE4ImageIO` |
| dicom3tools | turns the pixels into PGM files and the header into DICOM; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Medical image format FAQ, part 4](http://www.dclunie.com/medical-image-faq/html/part4.html): block order and header fields.
- [itkGE4ImageIO.cxx](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/GE/src/itkGE4ImageIO.cxx): ITK's reader. The repository has files for Claude and other agents (`CLAUDE.md`, `AGENTS.md`).
- [sgntopgm.cc](https://github.com/ImagingDataCommons/dicom3tools/blob/f9803c4046e03c6cb3d1347b7c47b2444c53851e/appsrc/simple/signa/sgntopgm.cc): reader for the pixels in dicom3tools.
- [signa.tpl](https://github.com/ImagingDataCommons/dicom3tools/blob/f9803c4046e03c6cb3d1347b7c47b2444c53851e/libsrc/src/dconvert/signa/signa.tpl): its list of header fields.

## Samples

None recorded yet.

## Original software

Not found. The files were written by the scanners themselves. The titles of archive.org were searched for "Signa" and "GE".

## Related formats

- [GE scanner image (IMGF)](../g/ge-scanner-image.md), the Genesis format of software 5.x.
- [GE CT 9800 image](../g/ge-ct-9800.md), from the same kind of computer.

## Technical specification

All whole numbers have the high byte first. The file is counted in blocks of 512 bytes.

| Block | Blocks | Contents |
| --- | --- | --- |
| 0 | 4 | System configuration |
| 4 | 2 | Changes made at the site |
| 6 | 2 | Study header |
| 8 | 2 | Series header |
| 10 | 2 | Image header |
| 12 | 4 | Header of the raw data |
| 16 | 10 | Pulse sequence |
| 26 | 2 | Pixel map, apparently never used |
| 28 | 256 | Pixels, for 256 × 256 |

Real numbers are Data General floats of 32 bits: a sign bit, a 7-bit exponent of 16 with 64 added, and a 24-bit fraction.

Some fields, as words of 16 bits counted from 0 in their header:

| Header | Word | Meaning |
| --- | --- | --- |
| Study | 32 | Study number, 5 characters |
| Study | 39 | Date, 9 characters |
| Study | 54 | Patient name, 32 characters |
| Series | 31 | Series number, 3 characters |
| Series | 112 | Kind: 0 normal, 1 copy of the screen, 2 composite |
| Series | 138 | Plane: 0 axial, 1 sagittal, 2 coronal, 3 oblique, 4 copy of the screen |
| Series | 139 | Name of the plane, text |
| Series | 151 | Field of view in mm, real |
| Image | 44 | Image number, 3 characters |
| Image | 73 | Location, real |
| Image | 77 | Thickness of the slice, real |
| Image | 82, 86, 88 | TR, TE and TI in µs, real |
| Image | 137, 138 | Rows and columns, as the reader in dicom3tools takes them |

The pixels are 16-bit numbers, row after row, not packed. That reader keeps only the low 12 bits.

## Open questions and notes

- The date is the first year in the copyright line of the reader in dicom3tools. The scanners are older.
- ITK doesn't use the fixed place of the pixels. It counts back from the end of the file: width × height × 2 bytes.

## Sources

- [Medical image format FAQ, part 4](http://www.dclunie.com/medical-image-faq/html/part4.html)
- [itkGE4ImageIO.cxx](https://github.com/InsightSoftwareConsortium/ITK/blob/f7ef01e261e5766a856065d33755658ec506b10c/Modules/IO/GE/src/itkGE4ImageIO.cxx)
- [sgntopgm.cc](https://github.com/ImagingDataCommons/dicom3tools/blob/f9803c4046e03c6cb3d1347b7c47b2444c53851e/appsrc/simple/signa/sgntopgm.cc)
- [signa.tpl](https://github.com/ImagingDataCommons/dicom3tools/blob/f9803c4046e03c6cb3d1347b7c47b2444c53851e/libsrc/src/dconvert/signa/signa.tpl)
