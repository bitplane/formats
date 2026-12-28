---
id: bruker-sfrm
name: "Bruker SFRM"
also_known_as: ["Bruker frame", "SAXI frame"]
kinds: ["scientific or geospatial"]
extensions: ["sfrm"]
mime_types: []
platforms: []
developers: ["Bruker"]
first_released: "<=1997"
date_basis: "sourced limit: the copyright year in the reader for this format in the source code of d*TREK"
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

# Bruker SFRM

Single pictures from the X-ray area detectors of Bruker. The pixels take one or two bytes; values that don't fit are kept in tables at the end of the file.

## How to recognise it

The header is text in pieces of 80 characters without line ends: a keyword filled up to 7 characters, a colon, and 72 characters for the value. The first keyword is `FORMAT`, with the value 86 or 100.

## Versions and variants

- **Format 86:** a readable table lists the high values together with their places.
- **Format 100:** binary tables hold low and high values without places. A baseline may be taken off the pixels.
- d*TREK mentions a format 101, which it doesn't read.

## What opens it

| Program | What it does |
|---|---|
| [FabIO](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/brukerimage.py) | reads and writes 86 and 100 |
| [dxtbx](https://github.com/cctbx/dxtbx/blob/4dcb1ba02900eabf953de85e5c41b044e544d29e/src/dxtbx/format/FormatBruker.py) | reads both |
| [d*TREK](https://github.com/RigakuOxfordDiffraction/d-star-trek/blob/733c2433ba815203747b8cfea10b148cdf769b49/DTTREK/bs.cpp) | reads both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [brukerimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/brukerimage.py), FabIO's reader for format 86
- [bruker100image.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/bruker100image.py), FabIO's reader for format 100
- [bs.cpp](https://github.com/RigakuOxfordDiffraction/d-star-trek/blob/733c2433ba815203747b8cfea10b148cdf769b49/DTTREK/bs.cpp), the reader of d*TREK
- [bruker.py](https://github.com/cctbx/cctbx_project/blob/4404e3ef9f769cce2054a118d2e22f6133c88bac/iotbx/detectors/bruker.py), the reader of cctbx

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker, without a result. The maker's site refuses automated readers and was not opened.

## Related formats

None known.

## Technical specification

From the readers of FabIO and d*TREK. All binary numbers are little-endian.

| Keyword | Meaning |
|---|---|
| `FORMAT` | 86 or 100 |
| `HDRBLKS` | size of the header in blocks of 512 bytes; the pixels follow it |
| `NROWS`, `NCOLS` | height and width |
| `NPIXELB` | bytes per pixel: 1, 2 or 4; in format 100 a second number gives the bytes per low value |
| `NOVERFL` | number of high values; in format 100 three numbers: low values, 2-byte high values, 4-byte high values |
| `NEXP` | its third number is the baseline |
| `LINEAR` | factor and offset to turn the pixels into real values |

A keyword may appear several times, to hold a long value. FabIO writes a number of header blocks that is a multiple of 5. Unused space in the header starts with the bytes `1A 04`, followed by dots.

**Format 86.** After the pixels comes one entry of 16 characters for each high value: 9 characters for the value and 7 for its place in the picture, counted from 0, row by row. The value takes the place of the pixel.

**Format 100.** After the pixels come three tables in this order: low values, 2-byte high values, 4-byte high values. Each is filled up to a multiple of 16 bytes.

1. A pixel of 255 in a 1-byte picture is replaced by the next 2-byte value.
2. A value of 65535 is replaced by the next 4-byte value.
3. A pixel of 0 is replaced by the next low value.
4. The baseline is added to all pixels that did not come from the table of low values.

If the number of low values is -1, steps 3 and 4 are left out.

## Open questions and notes

- The two readers differ in the low values: FabIO takes them as signed numbers, d*TREK as unsigned.
- d*TREK also adds a baseline to the pixels of format 86, FabIO does not.

## Sources

- Date: [bs.cpp](https://github.com/RigakuOxfordDiffraction/d-star-trek/blob/733c2433ba815203747b8cfea10b148cdf769b49/DTTREK/bs.cpp)
- [brukerimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/brukerimage.py)
- [bruker100image.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/bruker100image.py)
- [bruker.py](https://github.com/cctbx/cctbx_project/blob/4404e3ef9f769cce2054a118d2e22f6133c88bac/iotbx/detectors/bruker.py)
