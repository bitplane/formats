---
id: engauge-digitizer-document
name: "Engauge Digitizer document"
also_known_as: ["DIG"]
kinds: ["raster and vector", "document, catalogue or container"]
extensions: ["dig"]
mime_types: []
platforms: ["Linux", "Windows", "macOS"]
developers: ["Mark Mitchell"]
first_released: ""
date_basis: "no source"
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

# Engauge Digitizer document

The working file of Engauge Digitizer, a program that turns a scanned graph back into numbers. It keeps the picture of the graph together with the axis points, curves and settings that the user has added.

## How to recognise it

Files of version 6 and later are XML with the element `Document`. Older ones are binary and begin with the bytes `00 00 CA FE`.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| before 6 | binary, a data stream of the Qt library | [Document.cpp](https://github.com/akhuettel/engauge-digitizer/blob/575fc010b14d4999aadbbb5abe51a6be39e90e1e/src/Document/Document.cpp) |
| 6 | XML with one coordinate system | [Document.cpp](https://github.com/akhuettel/engauge-digitizer/blob/575fc010b14d4999aadbbb5abe51a6be39e90e1e/src/Document/Document.cpp) |
| 7 to 13 | XML with one or more coordinate systems | [Document.cpp](https://github.com/akhuettel/engauge-digitizer/blob/575fc010b14d4999aadbbb5abe51a6be39e90e1e/src/Document/Document.cpp) |

## What opens it

| Program | What it does |
|---|---|
| Engauge Digitizer | reads all versions up to its own and writes XML; its source is public |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Document.cpp](https://github.com/akhuettel/engauge-digitizer/blob/575fc010b14d4999aadbbb5abe51a6be39e90e1e/src/Document/Document.cpp): reading and writing of both forms.
- [DocumentSerialize.cpp](https://github.com/akhuettel/engauge-digitizer/blob/575fc010b14d4999aadbbb5abe51a6be39e90e1e/src/Document/DocumentSerialize.cpp): the names of all XML elements and attributes.

## Samples

None recorded yet.

## Original software

- [Engauge Digitizer on GitHub](https://github.com/akhuettel/engauge-digitizer)

## Related formats

None known.

## Technical specification

**XML form.** The element `Document` has the attributes `VersionNumber` (6 if it is missing; only the whole part counts) and `AxesPointsRequired` (3 if it is missing). Inside it come:

- `Image`, with the attributes `Width` and `Height`. Its text is the picture: base64 in a CDATA section. The bytes are a `QImage` as the Qt library writes it into a data stream.
- the coordinate systems (`CoordSystem`, from version 7), each with its settings and curves. A `Curve` has `CurvePoints`, made of `Point` elements with a `PositionScreen` in pixels of the picture.

In the program's error reports `Image` stands outside `Document` and the picture data are taken out. This is why width and height are stored separately.

**Binary form.** A data stream of the Qt library, in this order: the four bytes of the signature, the version as a 64-bit float, the version as text, a 32-bit number for the background, the picture (`QPixmap`), its name, and the data of the coordinate system.

## Open questions and notes

- How a `QImage` or `QPixmap` is stored depends on the Qt library and isn't described here.

## Sources

- Date: no source
- [Document.cpp](https://github.com/akhuettel/engauge-digitizer/blob/575fc010b14d4999aadbbb5abe51a6be39e90e1e/src/Document/Document.cpp)
- [DocumentSerialize.cpp](https://github.com/akhuettel/engauge-digitizer/blob/575fc010b14d4999aadbbb5abe51a6be39e90e1e/src/Document/DocumentSerialize.cpp)
