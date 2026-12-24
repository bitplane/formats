---
id: spdl-standard-page-description-language
name: "SPDL (Standard Page Description Language)"
also_known_as: ["ISO/IEC 10180"]
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: []
developers: ["ISO/IEC"]
first_released: "1995"
date_basis: "the first edition of the standard"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["software that opens it", "samples"]
---

# SPDL (Standard Page Description Language)

An international standard for finished pages with text, images and shapes in black and white, grey or colour. A document is a tree of page sets, pages and pictures. It can be written as readable text or as binary data. The standard was withdrawn in 2020.

## How to recognise it

In the binary form the object number of the standard, 06 05 28 CF 44 00 00 (hex), near the start

## Versions and variants

- **Clear text**: written in SGML (ISO 8879).
- **Binary**: written with the Basic Encoding Rules of ASN.1 (ISO/IEC 8824 and 8825).

## What opens it

Nothing found.

## Documentation

- [ISO/IEC 10180:1995](https://webstore.iec.ch/publication/9483): the standard, for sale
- [Preview of the standard](https://www.vde-verlag.de/iec-normen/preview-pdf/info_isoiec10180{ed1.0}en.pdf) (PDF): contents, scope and first pages
- [US patent 5,504,891](https://patents.google.com/patent/US5504891A/en): how the text form is turned into the binary form, with an example from an earlier draft

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PostScript](../p/postscript.md): an older page language
- [Interpress](../i/interpress.md): another one

## Technical specification

The standard is for sale. According to its contents, a document (`DOCUMENT`) holds page sets (`PAGESET`) and pages (`PAGE`), and these hold pictures (`PICTURE`). A picture can have a body in SPDL or in another format. Each part may start with a prologue that names fonts and other resources, and hints such as the size of the page contents.

## Open questions and notes

None recorded yet.

## Sources

- [ISO/IEC 10180:1995](https://webstore.iec.ch/publication/9483)
- [Preview of the standard](https://www.vde-verlag.de/iec-normen/preview-pdf/info_isoiec10180{ed1.0}en.pdf)
- [US patent 5,504,891](https://patents.google.com/patent/US5504891A/en)
