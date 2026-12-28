---
id: aarhus-mul
name: "MUL (Aarhus STM)"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["mul"]
mime_types: []
platforms: []
developers: ["SPECS"]
first_released: "<=2011"
date_basis: "sourced limit: Gwyddion's news list, which says when the reader was added"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "original software", "documentation"]
---

# MUL (Aarhus STM)

Collections of pictures from scanning tunnelling microscopes. Gwyddion calls them Aarhus MUL, and its reader says that the scale of the current holds for the microscopes from Aarhus and Oxford. One file holds many pictures, with an index at the start.

## How to recognise it

The first entry of the index has the number 1 and points to block 3, so the file starts with `01 00 03 00 00 00`. The reader warns that some [TGA](../t/tga.md) files begin in the same way. The extension is `.mul`.

## Versions and variants

The reader's notes speak of spare words in each label that later versions use for more settings.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [mulfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/mulfile.c), Gwyddion's reader, in a copy of its source on GitHub

The reader refers to a description of the format, but does not say where it is.
- [mulfile](https://github.com/matkrin/mulfile/blob/e8f70c270bf07ee2bf9bc4bff4f79211a71e77ae/README.rst): a reader in Python. Its readme says that the files come from SpecsProbe, the program for the SPM 150 Aarhus microscope of SPECS

## Samples

From the tests of mulfile:

- [`test_single_image.mul`](https://github.com/matkrin/mulfile/blob/e8f70c270bf07ee2bf9bc4bff4f79211a71e77ae/tests/test_files/test_single_image.mul) (524,800 bytes)
- [`test_mul.mul`](https://github.com/matkrin/mulfile/blob/e8f70c270bf07ee2bf9bc4bff4f79211a71e77ae/tests/test_files/test_mul.mul) (2,098,048 bytes)

## Original software

Not found. The program is SpecsProbe by SPECS, says the readme of mulfile. archive.org and the web were searched.

## Related formats

- [Quesant AFM](../q/quesant-afm.md): files from another microscope

## Technical specification

From Gwyddion's source. No second reader was found. Numbers are little-endian. The file is counted in blocks of 128 bytes.

**Index**: the first three blocks hold 64 entries of 6 bytes:

| Offset | Size | Contents |
|---|---|---|
| 0 | 2 | number of the picture, from 1. 0 for an unused entry |
| 2 | 4 | place of the picture, in blocks from the start of the file |

In the first unused entry, the place seems to be the length of the file in blocks.

**Label**: each picture starts with one block of 64 words of 16 bits:

| Word | Contents |
|---|---|
| 0 | number of the picture |
| 1 | its length in blocks, with the label |
| 2, 3, 4 | width, height and depth |
| 5 to 10 | year, month, day, hour, minute, second |
| 11, 12 | size of the area in x and y |
| 13, 14 | offset in x and y |
| 15 | scale of the height, in volts |
| 16 | tilt |
| 17 | speed, in 1/100 second |
| 18 | bias. The value times -10/32768 gives volts |
| 19 | current, in 1/100 nA |
| 20 to 30 | sample: a length byte, then 20 characters |
| after it | title, stored in the same way |
| after it | three words for later processing, the mode, a factor for the current, the number of point scans, the number of the unit, the version |
| 48 to 63 | spare words, some used for minimum, maximum and gain |

The modes are 0 height, 1 current, 5 V against Y, 6 I against Y and 8 voltage, with some others for spectra.

The pixels follow the label, with 16 bits each. They are signed, but unsigned in pictures of the current. The first stored row is the bottom row.

## Open questions and notes

The description that the reader's author used gives the size of the area in units of 0.1 ångström. The author found that this does not seem right, and uses 1 ångström.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS), version 2.24 (2011)
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [mulfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/mulfile.c)
- [Readme of mulfile](https://github.com/matkrin/mulfile/blob/e8f70c270bf07ee2bf9bc4bff4f79211a71e77ae/README.rst): the program SpecsProbe and its maker SPECS
