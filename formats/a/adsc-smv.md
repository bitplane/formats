---
id: adsc-smv
name: "ADSC and d*TREK image (SMV)"
also_known_as: ["SMV", "ADSC Quantum", "d*TREK image"]
kinds: ["scientific or geospatial"]
extensions: ["img", "smv"]
mime_types: []
platforms: []
developers: ["Area Detector Systems Corporation (ADSC)", "Molecular Structure Corporation (later Rigaku)"]
first_released: "<=1998"
date_basis: "sourced limit: the copyright year in the reader for ADSC detectors in the source code of d*TREK"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# ADSC and d*TREK image (SMV)

X-ray diffraction pictures from the Quantum detectors of ADSC, and the general image format of the d*TREK software for crystallography, which is a superset of it. A readable text header is followed by plain pixels.

## How to recognise it

The first bytes are `{`, a line feed and `HEADER_BYTES=`.

## Versions and variants

- **ADSC:** unsigned 16-bit pixels and a small set of keywords such as `BEAM_CENTER_X`, `DISTANCE`, `OSC_START` and `PIXEL_SIZE`.
- **d*TREK:** more types of numbers, one or more detectors with a prefix for each, and packing. Its files carry keywords such as `DTREK_VERSION`.
- **Written by adxv:** the header has 512 bytes and starts with `HEADER_BYTES=  512;` and `COMMENT=Written by adxv;`. The pixels are unsigned with 16 bits, or have 32 bits if the header says `TYPE=long_integer;`. Low byte first.
- **From Dexela detectors**, with the ending `.smv`: `TYPE` is `UNSIGNED_SHORT` or `float`. `SIZE3` is the number of pictures, which follow one another after the header.
- **Unrolled picture of a Rigaku RINT-RAPID II:** the header has 17408 bytes. The pixels are unsigned with 16 bits, low byte first.
- **Rigaku 2D-PXD:** one of the first five lines contains `Rigaku 2D-PXD Image Header Format`. `Data_type` is `long int` or `unsigned long int`.

## What opens it

| Program | What it does |
|---|---|
| [FabIO](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/dtrekimage.py) | reads and writes |
| [dxtbx](https://github.com/cctbx/dxtbx/blob/4dcb1ba02900eabf953de85e5c41b044e544d29e/src/dxtbx/format/FormatSMV.py) | reads files of many detectors |
| [d*TREK](https://github.com/RigakuOxfordDiffraction/d-star-trek/blob/733c2433ba815203747b8cfea10b148cdf769b49/DTTREK/Cimage_header.cpp) | reads and writes |
| [CBFlib](https://github.com/dials/cbflib/blob/813b9e2556db0670c56942f23574443bfc6fdcd2/src/img.c) | reads |
| [IPAnalyzer and ReciPro](https://github.com/seto77/Crystallography/blob/667352b5833f3d0462f9ea5bd74b92f26084ffb9/Images/ImageIO.cs) | read ADSC files and the four last variants above |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [d*TREK Image Format v1.1](https://web.archive.org/web/20170424224905/http://www.rigaku.com/downloads/software/free/dTREK%20Image%20Format%20v1.1.pdf), Rigaku/MSC, 2005, 30 pages, archived copy; the original address no longer works
- [img.c](https://github.com/dials/cbflib/blob/813b9e2556db0670c56942f23574443bfc6fdcd2/src/img.c), a reader in CBFlib, which quotes a message from ADSC of 2006 about the order of the pixels
- [FormatSMVADSC.py](https://github.com/cctbx/dxtbx/blob/4dcb1ba02900eabf953de85e5c41b044e544d29e/src/dxtbx/format/FormatSMVADSC.py), the reader of dxtbx for ADSC detectors, with their sizes

## Samples

None recorded yet.

## Original software

- [Adxv](https://www.scripps.edu/tainer/arvai/adxv.html), version 1.9.15, a free viewer for Linux and macOS, which writes one of the kinds above

It was not opened for this page.

## Related formats

None known.

## Technical specification

From the document of 2005 and the readers named above.

**Header.** The first line is `{`. Next comes `HEADER_BYTES=nnnnn;` with exactly five characters for the number, then lines of the form `KEY=value;`. All lines end with a line feed. Upper and lower case count in the keywords. The header ends with `}`, a line feed, a form feed and a line feed, and spaces fill it up to a multiple of 512 bytes. The document sets a limit of 195 times 512 bytes.

| Keyword | Meaning |
|---|---|
| `HEADER_BYTES` | size of the header; the pixels start there |
| `DIM` | number of dimensions, 2 |
| `SIZE1` | pixels in the fast direction |
| `SIZE2` | pixels in the slow direction |
| `BYTE_ORDER` | `little_endian` or `big_endian` |
| `TYPE` | `unsigned_short` in ADSC files |
| `Data_type` | d*TREK: `signed char`, `unsigned char`, `short int`, `long int`, `unsigned short int`, `unsigned long int`, `float IEEE`, `Compressed` or `Other_type` |
| `COMPRESSION` | d*TREK: kind of packing, or `none` |
| `SATURATED_VALUE` | d*TREK: value from which a pixel is overloaded |
| `RAXIS_COMPRESSION_RATIO` | d*TREK: see below |

A `long int` has 4 bytes.

**Pixels.** ADSC says: rows one after another, `SIZE1` columns and `SIZE2` rows, starting at the top left corner, seen from the X-ray source towards the front of the detector.

**High values.** When `RAXIS_COMPRESSION_RATIO` is given, an unsigned 16-bit pixel above 32767 stands for its low 15 bits times this number, usually 8 or 32. This is the coding of [Rigaku R-AXIS](../r/rigaku-r-axis.md).

**Mask.** A bitmap of the usable pixels may follow the picture. It starts with `BRLE`; then come big-endian 16-bit numbers, each a run of equal bits. The top bit says whether the run is of non-zero bits, the other 15 bits hold its length.

**Detectors.** dxtbx knows these unbinned sizes: 2304 x 2304 (Q4), 4096 x 4096 (Q210), 6144 x 6144 (Q315) and 4168 x 4168 (Q270).

## Open questions and notes

- The table of types in the document calls `unsigned long int` signed. This looks like a slip.
- In 32-bit files from adxv, IPAnalyzer sets values of 80000000h and above to 0. Its source doesn't say why.

## Sources

- [ImageIO.cs](https://github.com/seto77/Crystallography/blob/667352b5833f3d0462f9ea5bd74b92f26084ffb9/Images/ImageIO.cs), the reader of IPAnalyzer and ReciPro
- Date: [adscccd.cpp](https://github.com/RigakuOxfordDiffraction/d-star-trek/blob/733c2433ba815203747b8cfea10b148cdf769b49/DTTREK/adscccd.cpp)
- [d*TREK Image Format v1.1](https://web.archive.org/web/20170424224905/http://www.rigaku.com/downloads/software/free/dTREK%20Image%20Format%20v1.1.pdf)
- [img.c](https://github.com/dials/cbflib/blob/813b9e2556db0670c56942f23574443bfc6fdcd2/src/img.c)
- [FormatSMVADSC.py](https://github.com/cctbx/dxtbx/blob/4dcb1ba02900eabf953de85e5c41b044e544d29e/src/dxtbx/format/FormatSMVADSC.py)
