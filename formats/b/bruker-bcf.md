---
id: bruker-bcf
name: "Bruker composite file"
also_known_as: ["BCF", "Esprit hypermap"]
kinds: ["scientific or geospatial"]
extensions: [".bcf"]
mime_types: []
platforms: []
developers: ["Bruker"]
first_released: "<=2016"
date_basis: "sourced limit: the release notes of HyperSpy, version 1.0.0, which added a reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Bruker composite file

Maps of X-ray spectra from the Esprit software of Bruker, with the pictures of the electron microscope that belong to them. The file is a small file system with XML text and packed data in it.

## How to recognise it

The file starts with `AAMVHFSS`. This is the mark of the container, the Single File System by AidAim Software, so other programs may use it too.

## Versions and variants

Files of Esprit 1 have the number 2.40 at offset 0x124, files of Esprit 2 have 2.60. The members of the container may be packed or not. RosettaSciIO also reads files of the M4 Tornado, a machine without an electron beam. The same maker's `.spx` holds a single spectrum as XML and no picture.

## What opens it

| Program | What it does |
|---|---|
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/bruker.rst) | reads the pictures and the map of spectra |
| [PyMca](https://github.com/silx-kit/pymca/blob/bd99e317df98a916ca24818ca3dd68edcb29f44f/src/PyMca5/PyMcaIO/BrukerBCF.py) | reads the map through the library bcflight |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [bruker.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/bruker.rst), the notes of RosettaSciIO
- [_api.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/bruker/_api.py), the reader of RosettaSciIO
- [SFSEngine.pas](https://github.com/iliaivanov2016/aidaim/blob/d009adb1b595a8b9f79c3148f843989414157cca/SingleFileSystem/Source/SFSEngine.pas), the container in the source code of its maker, which AidAim Software put on GitHub under the MIT licence

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The container comes from the source of its maker and from RosettaSciIO, the members from RosettaSciIO alone. All numbers are little-endian.

**Container.** The first 0x118 bytes are the header for a file in several parts, starting with `AAMVHFSS`. After it come pages of equal size.

| Offset | Size | Contents |
|---|---|---|
| 0x118 | 8 | `AASFSSGN` |
| 0x120 | 4 | check sum |
| 0x124 | 4 | version, 32-bit float |
| 0x128 | 4 | size of a page |
| 0x140 | 4 | number of the first page with the directory |
| 0x144 | 4 | number of entries in the directory |
| 0x148 | 4 | number of pages |

Page n starts at 0x118 + n times the page size. Its first 32 bytes are a header of its own, and the first 4 of these are the number of the next page in a chain.

An entry of the directory has 512 bytes: number of the first page of the file's page list (4), size (8), three times (8 each), attributes (4), entry of the parent folder or -1 (4), check sum (4), 172 bytes for a password, a byte that is 1 for a folder, 3 bytes, the name (260 bytes, ending with a zero), 28 bytes. The page list of a file is a row of 32-bit page numbers.

A packed member starts with `AACS`, the block size (4), a check sum (4) and the number of blocks (4). The blocks start 0x80 bytes in. Each has 16 bytes in front: packed size, size, check sum and distance to the next block. The data is a zlib stream.

**Members.** `EDSDatabase/HeaderData` is XML. In it are the pictures of the microscope (`TRTImageData`, with 16-bit pixels), the settings (`TRTSEMData`) and the calibration (`TRTSpectrumHeader`). `EDSDatabase/SpectrumData0` and following hold the maps: height (4) and width (4), then from 0x1A0 the rows. A row starts with its number of filled pixels (4). Each pixel has 22 bytes in front:

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | column |
| 4 | 2 | channels of the map |
| 6 | 2 | channels of this pixel |
| 8 | 4 | not known |
| 12 | 2 | way of packing |
| 14 | 2 | not known |
| 16 | 2 | number of extra pulses |
| 18 | 4 | bytes of data |

| Packing | Data |
|---|---|
| 0 | a 16-bit channel number for each pulse |
| 1 | a 12-bit channel number for each pulse |
| other | runs of channels: a byte for the size of a number, a byte for the count of channels; with size 0 all are zero, else a base value of that size and then one number of half that size for each channel, to be added to it. Extra pulses follow as 16-bit channel numbers |

## Open questions and notes

In the maker's source a name has 260 bytes and 28 spare bytes follow; RosettaSciIO reads 256 and skips 32, which gives the same names.

## Sources

- Date: [release notes of HyperSpy](https://hyperspy.org/hyperspy-doc/current/changes.html)
- Container: [SFSFileCtrl.pas](https://github.com/iliaivanov2016/aidaim/blob/d009adb1b595a8b9f79c3148f843989414157cca/SingleFileSystem/Source/SFSFileCtrl.pas)
- [bruker.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/bruker.rst)
- [_api.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/bruker/_api.py)
- [SFSEngine.pas](https://github.com/iliaivanov2016/aidaim/blob/d009adb1b595a8b9f79c3148f843989414157cca/SingleFileSystem/Source/SFSEngine.pas)
