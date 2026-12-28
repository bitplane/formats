---
id: nt-mdt
name: "NT-MDT data (MDT)"
also_known_as: ["MDT"]
kinds: ["scientific or geospatial"]
extensions: ["mdt", "sxml"]
mime_types: []
platforms: []
developers: ["NT-MDT"]
first_released: "<=2004"
date_basis: "sourced limit: the year of the copyright in Gwyddion's reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# NT-MDT data (MDT)

Data of scanning probe microscopes by NT-MDT, such as the Solver and Ntegra series with the Nova software. A file is a chain of "frames". A frame is a picture, a set of curves, a text, a palette or a block of numbers with several dimensions.

## How to recognise it

The file starts with the bytes `01 B0 93 FF`. The extension is `.mdt`.

## Versions and variants

Pictures are stored as scanned frames (type 0) or as frames with several dimensions (type 106).

There is also an older pair of files, `.sxml` and `.dat`. The `.sxml` file is XML with the root `MDAList` and describes the axes. The `.dat` file next to it has the values as signed 32-bit numbers with the low byte first. Gwyddion reads such pairs as spectra over an area.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |
| [AtomicJ](https://github.com/pawelHerm/AtomicJ/blob/d0117b206f25a29e0d1c321cac9bcc875bdd8d07/AtomicJ/src/atomicJ/readers/mdt/MDTFrameReader.java) | reads |
| [SurfaceTopography](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/MDT.py) | reads scanned frames. Part of its code was written with an AI assistant |
| [SciFiReaders](https://github.com/pycroscopy/SciFiReaders/blob/2905c58bc37092e55af435641fc07a1c5059e7c9/SciFiReaders/readers/microscopy/spm/afm/mdt.py) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [nt-mdt.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/nt-mdt.c), Gwyddion's reader, in a copy of its source on GitHub
- [MDT.py](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/MDT.py), the layout as used by SurfaceTopography
- [oldmda.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/oldmda.c), Gwyddion's reader for the older pair, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

Not found. A search of the titles on archive.org gave nothing. The maker's site refuses automated readers.

## Related formats

- [AIST-NT](../a/aist-nt.md): files of another maker of microscopes

## Technical specification

From Gwyddion's source, compared with SurfaceTopography. Numbers are little-endian.

**File header**, 33 bytes: the signature, the length of all frames (32 bits), 4 bytes, the number of the last frame (16 bits, so there is one frame more than this), then 19 bytes of no known use.

**Frame header**, 22 bytes:

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | length of the frame, with this header |
| 4 | 2 | type |
| 6 | 2 | version |
| 8 | 12 | year, month, day, hour, minute, second, 16 bits each |
| 20 | 2 | length of the variables that follow |

| Type | Contents |
|---|---|
| 0 | picture |
| 1 | curves |
| 3 | text |
| 105, 106 | array with several dimensions, old and new |
| 107 | palette |
| 190, 201 | curves |

**Pictures (type 0)**: the variables start with three scales, for x, y and z. A scale is an offset and a step (32-bit floating point) and a code for the unit (16 bits): -5 to -1 for m, cm, mm, µm and nm, 0 for ångström, 1 for nA, 2 for V and so on. Then follow the channel and the mode (one byte each), the width and height (16 bits each) and the settings of the scan.

After the variables come four 16-bit numbers: a mode, the width, the height and the number of marked points. If there are marked points, 14 bytes and 16 bytes for each of them follow. Then come the pixels as signed 16-bit numbers. The height is offset + step × value. The first stored row is the bottom row. After the pixels there can be a title in code page 1251 and an XML text in UTF-16, each with its length in 32 bits before it.

**Arrays (type 106)**: a header gives the lengths of the parts that follow. These are a title, an XML text, the settings and a description of the array. The description has the number of dimensions and of measured quantities. Each of them has a record with a name, unit, offset, factor, first index, last index and type of number. A picture has two dimensions and one quantity. The type of number is 1, 2, 4 or 8 for unsigned numbers of so many bytes, the same with a minus sign for signed numbers, -5892 for 32-bit and -13320 for 64-bit floating point.

## Open questions and notes

The width of the area is not computed in the same way for the two kinds of picture. For arrays, Gwyddion multiplies the step by the number of pixels less one.

## Sources

- Date: [nt-mdt.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/nt-mdt.c)
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [MDT.py](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/MDT.py)
- [oldmda.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/oldmda.c)
