---
id: frt-microprof
name: "FRT MicroProf"
also_known_as: ["MicroProf FRT", "MicroProf TXT"]
kinds: ["scientific or geospatial"]
extensions: ["frt", "txt"]
mime_types: []
platforms: []
developers: ["Fries Research & Technology"]
first_released: "<=2005"
date_basis: "sourced limit: the copyright year in Gwyddion's reader"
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

# FRT MicroProf

Height maps from MicroProf, a machine that measures surfaces point by point with light. There is a binary form and a text form.

## How to recognise it

The binary form starts with `FRTM_GLIDERV1.00` or `FRTM_GLIDERV1.01`. The text form starts with `HeaderLines=`, and `ScanMode=` follows soon.

## Versions and variants

Version 1.01 gives the size of a block in 8 bytes, 1.00 in 4. Newer files can hold more than one picture.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads both forms |
| [SurfaceTopography](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/FRT.py) | reads the binary form. Part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [microprof.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/microprof.c), Gwyddion's reader, in a copy of its source on GitHub
- [FRT.py](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/FRT.py), the reader of SurfaceTopography

## Samples

- Test files of SurfaceTopography, binary form: [frt-1.frt](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/test/file_format_examples/frt-1.frt) (1,504,364 bytes) and [frt-2.frt](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/test/file_format_examples/frt-2.frt) (273,580 bytes)

## Original software

Not found. The program of the machine writes the files. The titles of archive.org were searched for "MicroProf".

## Related formats

None known.

## Technical specification

From the two readers above. Numbers are little-endian.

**Binary form**: 16 bytes of signature and a 16-bit number, then blocks. A block has a type (2 bytes), a size (4 bytes, or 8 in version 1.01) and the data. There are more than 70 types, mostly settings of the machine. The ones for the picture:

| Type | Contents |
|---|---|
| 000B | the pixels of the first picture |
| 0066 | width, height and bits per pixel, 4 bytes each |
| 0067 | width and height of the area in metres, two offsets and one more factor, 64-bit floating point, then the direction |
| 006C | measuring range (4 bytes) and height of one step in metres (64-bit floating point) |
| 007D | all pictures of a file with several |

Types are in hexadecimal. Block 007D starts with four 16-bit numbers. For each picture there are then four 32-bit numbers (kind, width, height, bits per pixel) and the pixels.

**Kinds of pictures** are bits: 0004 height, 0080 thickness, 0800 thickness of the sample, 1000 AFM, all hexadecimal.

**Pixels** have 16 bits without a sign or 32 bits with a sign. The bottom row comes first. The value 1 seems to mark a point without a height.

**Text form**: `HeaderLines=` gives the number of lines in the header. Then come lines `name=value`. The reader uses `XSize`, `YSize`, `XRange`, `YRange` and `ZScale`. Each later line has the column, the row and the value as whole numbers. Row 0 is at the bottom.

## Open questions and notes

None recorded yet.

## Sources

- [microprof.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/microprof.c)
- [FRT.py](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/FRT.py)
