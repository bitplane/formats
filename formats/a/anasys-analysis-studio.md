---
id: anasys-analysis-studio
name: "Anasys Analysis Studio (AXD, AXZ)"
also_known_as: ["AXD", "AXZ"]
kinds: ["scientific or geospatial"]
extensions: ["axd", "axz"]
mime_types: []
platforms: []
developers: ["Anasys Instruments"]
first_released: "<=2018"
date_basis: "sourced limit: Gwyddion's news list, which says when the reader was added"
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

# Anasys Analysis Studio (AXD, AXZ)

Data of the microscopes of Anasys Instruments, which measure the shape of a surface and its infrared spectrum. A file holds height maps and other pictures, and also spectra measured at single points.

## How to recognise it

An AXD file is an XML text in UTF-16. The address `anasysinstruments.com` is in its first lines. An AXZ file is the same text packed with gzip.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |
| [AtomicJ](https://github.com/pawelHerm/AtomicJ/blob/d0117b206f25a29e0d1c321cac9bcc875bdd8d07/AtomicJ/src/atomicJ/readers/anasys/AnasysImageReader.java) | reads the pictures |
| [SciFiReaders](https://github.com/pycroscopy/SciFiReaders/blob/2905c58bc37092e55af435641fc07a1c5059e7c9/SciFiReaders/readers/microscopy/spm/afm/axz.py) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [anasys_xml.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/anasys_xml.c), Gwyddion's reader, in a copy of its source on GitHub
- [AnasysImageReader.java](https://github.com/pawelHerm/AtomicJ/blob/d0117b206f25a29e0d1c321cac9bcc875bdd8d07/AtomicJ/src/atomicJ/readers/anasys/AnasysImageReader.java), the reader of AtomicJ

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for Anasys Instruments. The maker's site now leads to that of Bruker, which refuses automated readers, so it was not searched.

## Related formats

None known.

## Technical specification

From the sources of Gwyddion and AtomicJ. The root of the XML text is `Document`, with `DocType="IR"` and `Version="1.0"`.

**Pictures**: each is an element `HeightMap` in `HeightMaps`, with the attributes `Label` and `DataChannel` and these parts:

| Element | Contents |
|---|---|
| `Position/X`, `Y` | place of the picture, in micrometres |
| `Size/X`, `Y` | size of the area, in micrometres |
| `Resolution/X`, `Y` | width and height in pixels |
| `Units`, `UnitPrefix` | unit of the values and a letter for its size, such as `n` for nano |
| `Tags/Tag` | pairs of `Name` and `Value`, such as `ScanAngle` and `TraceRetrace` |
| `SampleBase64` | the pixels, as base64 of 32-bit little-endian floating point numbers |

At a scan angle of 0, the first stored row is the bottom row. Gwyddion turns the picture by the scan angle.

**Spectra**: elements in `RenderedSpectra` have `StartWavenumber`, `EndWavenumber`, `DataPoints` and `Location`. Their values are in `DataChannels`, also as `SampleBase64`.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS), version 2.52 (2018)
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [anasys_xml.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/anasys_xml.c)
- [AnasysImageReader.java](https://github.com/pawelHerm/AtomicJ/blob/d0117b206f25a29e0d1c321cac9bcc875bdd8d07/AtomicJ/src/atomicJ/readers/anasys/AnasysImageReader.java)
