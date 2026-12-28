---
id: rigaku-r-axis
name: "Rigaku R-AXIS"
also_known_as: ["RAXIS", "R-Axis IV", "R-Axis II"]
kinds: ["scientific or geospatial"]
extensions: ["img"]
mime_types: []
platforms: []
developers: ["Rigaku"]
first_released: "<=1995"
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

# Rigaku R-AXIS

X-ray diffraction pictures from the R-AXIS image plate detectors of Rigaku. The header is a fixed list of fields; the pixels have 16 bits, with a trick for high values.

## How to recognise it

The file starts with `RAXIS` or `R-AXIS`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [d*TREK](https://github.com/RigakuOxfordDiffraction/d-star-trek/blob/733c2433ba815203747b8cfea10b148cdf769b49/DTTREK/raxis.cpp) | reads and writes |
| [FabIO](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/raxisimage.py) | reads |
| [dxtbx](https://github.com/cctbx/dxtbx/blob/4dcb1ba02900eabf953de85e5c41b044e544d29e/src/dxtbx/format/FormatRAXIS.py) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [raxis.h](https://github.com/RigakuOxfordDiffraction/d-star-trek/blob/733c2433ba815203747b8cfea10b148cdf769b49/DTTREK/raxis.h) and [raxis.cpp](https://github.com/RigakuOxfordDiffraction/d-star-trek/blob/733c2433ba815203747b8cfea10b148cdf769b49/DTTREK/raxis.cpp), the reader of d*TREK, a program of the maker's own group
- [raxisimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/raxisimage.py), FabIO's reader
- [raxis.py](https://github.com/cctbx/cctbx_project/blob/4404e3ef9f769cce2054a118d2e22f6133c88bac/iotbx/detectors/raxis.py), the reader of cctbx
- [CrystalClear 1.3.6, manual](https://archive.org/details/manualzilla-id-6668118), in Japanese: Rigaku's program for measuring with CCD detectors

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org have no program for the R-AXIS, only manuals, and the web archive's lists for rigaku.com could not be read.

## Related formats

None known.

## Technical specification

From the readers above. The numbers are usually big-endian; dxtbx looks at the name of the computer at offset 812 to find out.

| Offset | Size | Contents |
|---|---|---|
| 0 | 10 | name of the device |
| 10 | 10 | version |
| 20 | 20 | name of the crystal |
| 40 | 12 | crystal system |
| 52 | 24 | unit cell, six 32-bit floats |
| 76 | 12 | space group |
| 92 | 80 | memo |
| 256 | 12 | date |
| 268 | 20 | operator |
| 292 | 4 | wavelength, float |
| 344 | 4 | distance to the detector, float |
| 520, 524, 528 | 4 each | phi: zero, start and end, floats |
| 532 | 4 | number of the frame |
| 536 | 4 | exposure in minutes, float |
| 540, 544 | 4 each | place of the direct beam in pixels, floats |
| 768, 772 | 4 each | width and height in pixels |
| 776, 780 | 4 each | width and height of a pixel in millimetres, floats |
| 784 | 4 | length of a record in bytes |
| 788 | 4 | number of records |
| 800 | 4 | ratio for high values, float |
| 812 | 10 | name of the computer |

**Pixels.** Each row is a record of its own. The header takes up the space of one record, so the first row starts at the record length. A record may be longer than its row. FabIO goes another way and takes the last width x height x 2 bytes of the file.

**High values.** A pixel with the top bit set stands for its low 15 bits times the ratio.

## Open questions and notes

- cctbx always multiplies by 32 instead of using the ratio in the header.
- FabIO puts the date at another place, before the reserved bytes that d*TREK has in front of it.

## Sources

- Date: [raxis.cpp](https://github.com/RigakuOxfordDiffraction/d-star-trek/blob/733c2433ba815203747b8cfea10b148cdf769b49/DTTREK/raxis.cpp)
- [raxis.h](https://github.com/RigakuOxfordDiffraction/d-star-trek/blob/733c2433ba815203747b8cfea10b148cdf769b49/DTTREK/raxis.h)
- [raxisimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/raxisimage.py)
- [raxis.py](https://github.com/cctbx/cctbx_project/blob/4404e3ef9f769cce2054a118d2e22f6133c88bac/iotbx/detectors/raxis.py)
