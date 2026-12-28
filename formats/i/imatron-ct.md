---
id: imatron-ct
name: "Imatron electron-beam CT image"
also_known_as: ["Imatron C-100", "Imatron C-150"]
kinds: ["raster", "scientific or geospatial"]
extensions: []
mime_types: []
platforms: ["RT-11"]
developers: ["Imatron"]
first_released: "<=1996"
date_basis: "sourced limit: the date of the oldest description"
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

# Imatron electron-beam CT image

The picture file of Imatron's very fast CT scanners C-100, C-150, C-150L, C-150XP and C-150LXP, which steer a beam of electrons and have no turning tube. One file holds a whole series of slices. Its headers aren't fixed: two tables list each field by name, type and place.

## How to recognise it

There is no signature. Block 0 holds 15 small numbers and is zero from word 15 on. The first table contains names such as `IFHLEN` and `IPATNA`.

## Versions and variants

Word 7 of block 0 is a version number for the file type; the description doesn't list the versions.

## What opens it

| Program | What it does |
|---|---|
| dicom3tools | reads the headers and slices and turns them into DICOM; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Medical image format FAQ, part 3](http://www.dclunie.com/medical-image-faq/html/part3.html): the maker's description, as of 29 February 1996, with all field names.
- [imtnhdrc.cc](https://github.com/ImagingDataCommons/dicom3tools/blob/f9803c4046e03c6cb3d1347b7c47b2444c53851e/libsrc/src/dconvert/imtn/imtnhdrc.cc), [imtnptrs.h](https://github.com/ImagingDataCommons/dicom3tools/blob/f9803c4046e03c6cb3d1347b7c47b2444c53851e/libsrc/src/dconvert/imtn/imtnptrs.h) and [imtn.tpl](https://github.com/ImagingDataCommons/dicom3tools/blob/f9803c4046e03c6cb3d1347b7c47b2444c53851e/libsrc/src/dconvert/imtn/imtn.tpl): the reader and its list of fields.

## Samples

None recorded yet.

## Original software

Not found. The Internet Archive was searched for the maker's name, and the list of files saved from the maker's site imatron.com shows reports, no programs.

## Related formats

- [GE CT 9800 image](../g/ge-ct-9800.md)

## Technical specification

The disks belong to the RT-11 system. Files are counted in blocks of 256 words of 16 bits, 512 bytes, low byte first. Copying to another computer may have swapped the bytes.

**Block 0** (words from 0):

| Word | Meaning |
| --- | --- |
| 0 | First block of the table for the file header |
| 1 | Number of its entries |
| 2 | First block of the file header's data |
| 3 | First block of the table for the slice headers |
| 4 | Number of its entries |
| 5 | First block of the list with the places of the slice headers |
| 6 | Words per table entry, 6 |
| 7 | Version of the file type |
| 8 | Blocks of detector offsets |
| 9–13 | Lengths in blocks: file header table, file header data, slice header table, list of places, data of one slice header |
| 14 | First block of the detector offsets |

**Tables.** An entry has 12 bytes: the name (6 characters and a zero byte), the type (`I` whole number of 16 bits, `B` byte, `F` real), the place of the value as a word number from 1, and the number of values. A block takes 42 entries; no entry crosses the end of a block. The reader in dicom3tools takes reals as VAX F floats.

**List of places.** One 16-bit block number per slice, for its header data.

**Main fields.**

| Name | Header | Meaning |
| --- | --- | --- |
| `NSLICE` | file | Number of slices |
| `IORGAN` | file | Kind of data; 2 is a picture |
| `IDATYP` | file | 3 for 11-bit pictures, 8 for 12-bit pictures |
| `PIXLEN` | file | Size of a pixel in mm |
| `ISTHCK` | file | Thickness of the slices |
| `ISDATP` | slice | Block number of the slice's pixels |
| `NROWS`, `NCOLS` | slice | Rows and columns |
| `RSCALE`, `RMIN` | slice | Real value = stored value ÷ `RSCALE` + `RMIN` |
| `SLSIZE` | slice | Size of the slice in words |

**Pixels.** One word each, row after row, not packed. For CT pictures the Hounsfield number is the stored value − 1000.

## Open questions and notes

- The maker's text warns that the format may change at any time.
- A note in dicom3tools calls the numbers in the list of places 32 bits long, but its code reads 16.

## Sources

- [Medical image format FAQ, part 3](http://www.dclunie.com/medical-image-faq/html/part3.html)
- [imtnhdrc.cc](https://github.com/ImagingDataCommons/dicom3tools/blob/f9803c4046e03c6cb3d1347b7c47b2444c53851e/libsrc/src/dconvert/imtn/imtnhdrc.cc)
- [imtnptrs.h](https://github.com/ImagingDataCommons/dicom3tools/blob/f9803c4046e03c6cb3d1347b7c47b2444c53851e/libsrc/src/dconvert/imtn/imtnptrs.h)
- [imtn.tpl](https://github.com/ImagingDataCommons/dicom3tools/blob/f9803c4046e03c6cb3d1347b7c47b2444c53851e/libsrc/src/dconvert/imtn/imtn.tpl)
