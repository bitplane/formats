---
id: esrf-data-format
name: "ESRF data format (EDF)"
also_known_as: ["EDF", "EHF"]
kinds: ["scientific or geospatial"]
extensions: ["edf"]
mime_types: []
platforms: []
developers: ["European Synchrotron Radiation Facility (ESRF)"]
first_released: "<=2009"
date_basis: "sourced limit: the change log of FabIO, whose version 0.0.4 read it"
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

# ESRF data format (EDF)

The general file format for pictures and other tables of measured numbers at the ESRF, the synchrotron in Grenoble. A header in plain text is followed by the numbers, and several such pairs may stand in one file. It has nothing to do with the European Data Format for medical signals, which has the same short name.

## How to recognise it

The file starts with `{` and a line feed, or with `{`, carriage return, line feed and `EDF`. The header has lines of the form `Key = value ;` and usually a key `ByteOrder` or `HeaderID`. A `HEADER_BYTES=` right after the first line points to [ADSC and d*TREK image (SMV)](../a/adsc-smv.md) instead.

## Versions and variants

FabIO lists several beginnings:

- `{`, line feed: the older form
- `{`, carriage return, line feed, `EDF`: since version 2.4
- the same with a line feed, or a carriage return and a line feed, in front: later forms, which Fit2D refuses to read

## What opens it

| Program | What it does |
|---|---|
| [FabIO](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/edfimage.py) | reads and writes, also files with several pictures |
| [cctbx](https://github.com/cctbx/cctbx_project/blob/4404e3ef9f769cce2054a118d2e22f6133c88bac/iotbx/detectors/edf.py) | reads simple files |
| [dioptrin-io](https://github.com/CPrescher/dioptrin-io/blob/d1b5115686807631f63ae8ee094807a7545f2cfc/src/edf.rs) | reads; part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [edfimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/edfimage.py), FabIO's reader and writer, which comes from the ESRF itself

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for FIT2D and nothing fitting was found. The maker's site, www.esrf.fr, refuses automated readers, so it was not looked at.

## Related formats

None known.

## Technical specification

From FabIO's source.

A header starts with `{` and ends with `}` and a line feed. It is filled up so that its size is a multiple of 512 bytes. Each line holds `Key = value ;`.

| Key | Meaning |
|---|---|
| `HeaderID` | for example `EH:000001:000000:000000` |
| `Image` | number of the picture |
| `ByteOrder` | `LowByteFirst` or `HighByteFirst` |
| `DataType` | see below |
| `Dim_1` | size in the fast direction, the width |
| `Dim_2` | size in the slow direction, the height; more dimensions may follow |
| `Size` | bytes of data |
| `Compression` | none, or a packing such as gzip, bzip2 or byte offset |

Newer files have keys that begin with `EDF_`. `EDF_DataBlockID` names a block, for example `1.Image.Psd`; `EDF_HeaderSize` and `EDF_BinarySize` give the sizes of its two parts; `EDF_BinaryFileName`, `EDF_BinaryFilePosition` and `EDF_BinaryFileSize` point to data in another file. A first block that only holds general keys, with `EDF_DataFormatVersion` among them, has no picture.

| Data type | Names |
|---|---|
| 8 bits | `SignedByte`, `UnsignedByte` |
| 16 bits | `SignedShort`, `UnsignedShort` |
| 32 bits | `SignedInteger`, `UnsignedInteger`, `SignedLong`, `UnsignedLong` |
| 64 bits | `Signed64`, `Unsigned64` |
| 32-bit float | `FloatValue`, `Float`, `FloatIEEE32` |
| 64-bit float | `DoubleValue`, `Double`, `DoubleIEEE64` |

FabIO knows more spellings, and also 128-bit floats. Without a `DataType` it takes unsigned 16-bit numbers.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Changelog.rst](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/doc/source/Changelog.rst)
- [edfimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/edfimage.py)
