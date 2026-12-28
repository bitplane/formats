---
id: oxford-diffraction-img
name: "Oxford Diffraction image (CrysAlis)"
also_known_as: ["OXD", "OD Sapphire", "CrysAlis image", "ROD"]
kinds: ["scientific or geospatial"]
extensions: ["img"]
mime_types: []
platforms: []
developers: ["Oxford Diffraction (later Rigaku Oxford Diffraction)"]
first_released: "<=2009"
date_basis: "sourced limit: the change log of FabIO, whose first listed version read \"many other formats\""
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

# Oxford Diffraction image (CrysAlis)

X-ray diffraction pictures of the CrysAlis software for the diffractometers of Oxford Diffraction, later Rigaku Oxford Diffraction. The pixels are packed as differences.

## How to recognise it

The first line is `OD SAPPHIRE`, followed by a version number, 3.0 or 4.0.

## Versions and variants

The second line names the packing: `TY1`, `TY5` or `TY6`. Files without packing have 32-bit numbers.

## What opens it

| Program | What it does |
|---|---|
| [FabIO](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/OXDimage.py) | reads and writes |
| [dxtbx](https://github.com/cctbx/dxtbx/blob/4dcb1ba02900eabf953de85e5c41b044e544d29e/src/dxtbx/format/FormatROD.py) | reads version 4.0 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OXDimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/OXDimage.py), FabIO's reader and writer, with the list of header fields
- [FormatROD.py](https://github.com/cctbx/dxtbx/blob/4dcb1ba02900eabf953de85e5c41b044e544d29e/src/dxtbx/format/FormatROD.py), the reader of dxtbx
- [CrysAlis Pro, user manual](https://archive.org/details/manuallib-id-2628930) (Agilent). It was not read for this page

## Samples

None recorded yet.

## Original software

The program is CrysAlis Pro. It isn't open to everyone: [the maker's page](https://rigaku.com/products/crystallography/x-ray-diffraction/crysalispro), now at Rigaku, has no download. The titles on archive.org gave only a manual, and the web archive's list for oxford-diffraction.com could not be read.

## Related formats

None known.

## Technical specification

From the two readers. All binary numbers are little-endian.

**Header.** It starts with 256 bytes of text:

| Line | Contents |
|---|---|
| 1 | `OD SAPPHIRE  3.0` |
| 2 | `COMPRESSION=TY1 ( 50.1)`, the packing and its ratio |
| 3 | `NX=` width, `NY=` height, `OI=` number of 16-bit extra values, `OL=` number of 32-bit extra values |
| 4 | `NHEADER=` size of the whole header, then `NG=`, `NS=`, `NK=`, `NS=`, `NH=`, the sizes of its binary parts |
| 5 | `NSUPPLEMENT=` size of a further part |
| 6 | `TIME=` |

Five binary parts follow, usually of 512, 768, 1024, 512 and 2048 bytes: general, special, diffractometer, statistics and history. A header then has 5120 bytes, and the pixels follow.

**TY1.** The picture is one long row. Each pixel has one byte, and the byte minus 127 is the difference from the pixel before. A byte of 254 means that the difference stands in the next 16-bit extra value, 255 that it stands in the next 32-bit one. After the bytes come all 16-bit values, then all 32-bit values.

**TY5.** The same codes, but each row is packed for itself and the extra values stand right behind their codes. The first pixel of a row is not a difference. A table with the place of each row, 32 bits per row, follows the data.

**TY6.** A 32-bit length comes first. The first pixel of a row is stored as in TY5, then blocks of 16 pixels follow. A block begins with a byte with two widths of 4 bits, the lower one for the first 8 values and the higher one for the other 8. The values follow, lowest bits first. For a width n above 1, each is stored with (2^(n-1) - 1) added. A value that comes out as 127 or 128 means that the difference has 16 or 32 bits and stands after the 16 packed values. Pixels that don't fill a block are stored as in TY5. The table of rows follows as in TY5.

## Open questions and notes

None recorded yet.

## Sources

- [OXDimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/OXDimage.py)
- [FormatROD.py](https://github.com/cctbx/dxtbx/blob/4dcb1ba02900eabf953de85e5c41b044e544d29e/src/dxtbx/format/FormatROD.py)
