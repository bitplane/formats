---
id: dcs
name: "DCS"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["dcs", "eps", "c", "m", "y", "k"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Quark"]
first_released: "<=1993"
date_basis: "sourced"
registry_ids:
  just_solve: "DCS"
  pronom: ["x-fmt/149"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# DCS

DCS (Desktop Color Separation) is a way of storing a picture already split into printing inks. It was made by Quark for QuarkXPress and is built from [EPS](../e/encapsulated-postscript.md) files: one main file with a preview, and one EPS per ink. It mostly carries raster pictures.

## How to recognise it

The main file is an EPS file. What marks it as DCS is a set of comments before `%%EndComments` that point to the plates; in version 2.0 these are `%%PlateFile:` lines. The plates of a version 1 set have the extensions `.c`, `.m`, `.y` and `.k`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | not found | always five files: main file plus cyan, magenta, yellow and black | [Prepressure](https://www.prepressure.com/library/file-formats/eps-dcs) |
| 2.0 | June 1993, revised May 1995 | single-file form, spot colours, `%%PlateFile` comment | [DCS 2.0 specification](https://www.printtechnologies.org/standards/files/dcs20spec.pdf) |

PRONOM: [x-fmt/149](https://pronom.nationalarchives.gov.uk/x-fmt/149), an outline entry with no signature.

## What opens it

| Program | What it does |
|---|---|
| any EPS reader | unpacks the pictures inside: a set of EPS files, one per ink |

This comes from an independent secondary source. No files have been opened to test it.

## Documentation

- [DCS 2.0 specification](https://www.printtechnologies.org/standards/files/dcs20spec.pdf) (June 1993, revised May 1995)
- [Prepressure: The DCS file format](https://www.prepressure.com/library/file-formats/eps-dcs)
- [PrintWiki: Desktop Color Separation](https://printwiki.org/Desktop_Color_Separation)

## Samples

None recorded yet.

## Original software

- [QuarkXPress 3.32](https://archive.org/details/QuarkXPress_For_Macintosh_and_Power_Macintosh_Quark_1996_3.32), Quark, 1996, for Classic Mac OS
- [QuarkXPress 3.31, Greek edition](https://archive.org/details/gr-quark-3.31), 1995, for Classic Mac OS
- [QuarkXPress 4.0, demo](https://archive.org/details/QuarkXPress_40_demo), 1997, for Windows
- [QuarkXPress 5.0](https://archive.org/details/quarkxpress5.0version5.00r02002), 2002
- [QuarkXPress 6.1](https://archive.org/details/quarkxpress6.1version6.1r02004), 2004

None of them was opened for this page.

## Related formats

- [Encapsulated PostScript](../e/encapsulated-postscript.md): the format it is built from

## Technical specification

PostScript text. The main file is a normal EPS with a full composite picture and extra header comments. In version 2.0 each ink has one line:

- several files: `%%PlateFile: (Cyan) EPS Local filename`
- single file: `%%PlateFile: (Cyan) EPS #offset size`, with the offset from the start of the file and both numbers in decimal

A `#` at the start of the third field is what tells the two forms apart, and they must not be mixed. The plates are EPS files that should have no preview. The bitmap in a plate may be JPEG-compressed (Prepressure).

## Open questions and notes

The year of DCS 1.0 was not found; 1993 is the date of the 2.0 specification. The NPES link given by the ArchiveTeam wiki is dead; the same file is now at printtechnologies.org.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DCS), CC0
- Date: [DCS 2.0 specification](https://www.printtechnologies.org/standards/files/dcs20spec.pdf)
- [Prepressure](https://www.prepressure.com/library/file-formats/eps-dcs)
