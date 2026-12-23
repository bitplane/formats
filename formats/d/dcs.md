---
id: dcs
name: "DCS"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["dcs", "eps", "c", "m", "y", "k"]
mime_types: []
platforms: []
developers: []
first_released: "~1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "DCS"
  pronom: ["x-fmt/149"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification", "samples"]
---

# DCS

DCS (Desktop Color Separation) is an image format that is derived from EPS ([Encapsulated PostScript](../e/encapsulated-postscript.md)), and is in fact basically a collection of several EPS files. While EPS is primarily a vector format, DCS is used mostly for raster images (though it is capable of carrying vector data as well). Its use is for holding the color-separated parts of an image for sending to a press for printing. Variants exist that consist of several distinct files (with .eps, .c, .y, .m, and .k extensions, where the .eps file is the main file with a preview image and links to the other files, and the others are color-separated versions for cyan, yellow, magenta, and black), as well as a version that is in one file (containing the five files concatenated together).

## How to recognise it

Not recorded yet.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Desktop Color Separation File | not given | [x-fmt/149](https://pronom.nationalarchives.gov.uk/x-fmt/149) |

## What opens it

| Program | What it does |
|---|---|
| any EPS reader | unpacks the pictures inside: a set of EPS files, one per ink |

This comes from an independent secondary source. No files have been opened to test it.

## Documentation

### More links

- [Adobe technical document](http://www.adobe.com/support/techdocs/316726.html)
- [Prepressure: The DCS File Format](http://www.prepressure.com/library/file-formats/eps-dcs)
- [PrintWiki article](http://printwiki.org/Desktop_Color_Separation)
- [Quark DCS documentation](http://www.npes.org/pdf/DCS20Spec.pdf)
- [Desktop Color Separations](https://en.wikipedia.org/wiki/Desktop_Color_Separations)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DCS), CC0
