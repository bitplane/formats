---
id: ecat6
name: "ECAT 6"
also_known_as: ["ECAT 6.4", "CTI ECAT matrix file"]
kinds: ["scientific or geospatial"]
extensions: ["img"]
mime_types: []
platforms: []
developers: ["CTI PET Systems"]
first_released: "<=1989"
date_basis: "first copyright year in CTI's code, from which XMedCon's reader comes"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# ECAT 6

ECAT 6 is the file of the ECAT PET scanners before [version 7](../e/ecat7-pet-volume.md). One file holds many two-dimensional pictures, called matrices, one for each slice, time step and bed position.

## How to recognise it

- There is no signature. Blocks have 512 bytes, and the second block is a directory: its first four 32-bit numbers, least significant byte first, are the number of free entries, the next directory block, the previous one and the number of used entries. Free and used entries add up to 31.
- The number at byte 54 is 1 to 4.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [XMedCon](https://xmedcon.sourceforge.io/) | Reads and writes the files |
| [STIR](https://stir.sourceforge.net/) | Reads the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [XMedCon](https://xmedcon.sourceforge.io/), files `m-matrix.c` and `m-ecat64.c` in the source archive, based on CTI's own code
- [ecat6_types.h](https://github.com/UCL/STIR/blob/6c98811b7204b55cacce55d8661a1732e851051e/src/include/stir/IO/ecat6_types.h) and [ecat6_utils.cxx](https://github.com/UCL/STIR/blob/6c98811b7204b55cacce55d8661a1732e851051e/src/IO/ecat6_utils.cxx), STIR's reader, of the same origin

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [ECAT7 PET volume](../e/ecat7-pet-volume.md): the later form, one volume for each matrix
- [Interfile](../i/interfile.md): what the pictures were exchanged in

## Technical specification

All numbers in the headers have their least significant byte first; floating point numbers are in the VAX's F form. Blocks have 512 bytes and are counted from 1. Block 1 is the main header, block 2 the first directory.

**Directory block.** Four numbers of 32 bits (free entries, next directory block, previous one, used entries), then up to 31 entries of four numbers: matrix number, first block, last block, state. The chain ends when the next block is 2 again.

**Matrix number**, 32 bits:

| Bits | Content |
| --- | --- |
| 0 to 8 | Time step (frame) |
| 9, 10 | Bits 8 and 9 of the plane |
| 11 | High bit of the data number |
| 12 to 15 | Bed position |
| 16 to 23 | Bits 0 to 7 of the plane |
| 24 to 29 | Gate |
| 30, 31 | Low bits of the data number |

**Main header**, some fields:

| Offset | Content |
| --- | --- |
| 28 | Original file name (20 characters) |
| 48 | Version of the software |
| 50 | Data type |
| 52 | Scanner |
| 54 | Kind of file: 1 sinogram, 2 picture, 3 attenuation, 4 normalisation |
| 66 to 76 | Day, month, year, hour, minute, second of the scan |
| 78, 86 | Isotope (8 characters), its half-life |
| 154 | Calibration factor |
| 162, 174, 190 | Study, patient number, patient name |
| 356 | Hospital (20 characters) |
| 376, 378, 380, 382 | Number of planes, time steps, gates and bed positions |
| 448 | Distance between planes |

**Picture.** The first block of a matrix is its own header, and the pixels follow in the next block.

| Offset in the picture's header | Content |
| --- | --- |
| 126 | Data type |
| 128 | Number of dimensions |
| 132, 134 | Width, height |
| 160, 164 | Origin |
| 168 | Zoom |
| 172 | Factor that turns stored numbers into real ones |
| 176, 178 | Smallest and largest stored number |
| 184 | Pixel size in cm |
| 188 | Slice thickness |
| 192, 196 | Length and start of the time step |
| 420 | Note (40 characters) |

| Data type | Meaning |
| --- | --- |
| 1 | Bytes |
| 2, 3 | 16-bit and 32-bit integers, least significant byte first |
| 4 | VAX floating point |
| 5 | IEEE floating point |
| 6, 7 | 16-bit and 32-bit integers, most significant byte first |

## Open questions and notes

- XMedCon's manual calls the files big-endian, but its code reads the headers with the least significant byte first.
- Both readers go back to CTI's code, so they don't confirm each other.

## Sources

- [XMedCon](https://xmedcon.sourceforge.io/)
- [ecat6_types.h](https://github.com/UCL/STIR/blob/6c98811b7204b55cacce55d8661a1732e851051e/src/include/stir/IO/ecat6_types.h)
- [ecat6_utils.cxx](https://github.com/UCL/STIR/blob/6c98811b7204b55cacce55d8661a1732e851051e/src/IO/ecat6_utils.cxx)
