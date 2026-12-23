---
id: ptex
name: "Ptex"
also_known_as: []
kinds: ["texture"]
extensions: ["ptx", "ptex"]
mime_types: []
platforms: []
developers: ["Walt Disney Animation Studios"]
first_released: "2006"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Ptex

A texture format made by Walt Disney Animation Studios for 3D films. It stores a separate small picture for each face of a model, so no map from flat picture to model is needed.

## How to recognise it

Begins `Ptex`, then the version number as four bytes (TrID, from 8 files).

## Versions and variants

| Version | Date | What changed |
|---|---|---|
| 1.0 | September 2006 | first version |
| 1.1 | February 2007 | edited faces also store an average value |
| 1.2 | January 2009 | more flags and border modes; large extra data stored apart |
| 1.3 | October 2009 | minor version number added; a marker that keeps older readers away from new blocks |
| 1.3r1 | June 2010 | text corrected to match the program |

From the [specification](https://ptex.us/PtexFile.html). Ptex was released as open source on 15 January 2010.

## What opens it

| Program | What it does |
|---|---|
| OIIO | reads, through the Ptex library; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Ptex File Format Specification 1.3r1](https://ptex.us/PtexFile.html)
- [Ptex website](https://ptex.us/)

## Samples

None recorded yet.

## Original software

- The Ptex library, open source, from the [Ptex website](https://ptex.us/)

## Related formats

None known.

## Technical specification

Low byte first. A 64-byte header is followed by an entry for each face with its size, then the pictures for each level of detail, each level half the size of the one before. Channels are stored apart, sometimes as differences between neighbours, and packed with deflate. The first pixel is at the bottom left.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://ptex.us/PtexFile.html>, the date of version 1.0
- [oiio: `src/ptex.imageio/ptexinput.cpp`](https://github.com/AcademySoftwareFoundation/OpenImageIO/blob/3aa2025971b79c644a14ff031d049bf1a44dbd5b/src/ptex.imageio/ptexinput.cpp)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Ptex Texture)
- <https://ptex.us/PtexFile.html>
