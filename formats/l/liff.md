---
id: liff
name: "LIFF"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["liff"]
mime_types: []
platforms: []
developers: []
first_released: "~1993"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "LIFF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification", "samples"]
---

# LIFF

LIFF (Layered Image File Format) is used in microscope image processing by the OpenLab suite. Despite "open" in this name, it is a proprietary format. It does, however, have extensibility built into the format, similarly to [TIFF](../t/tiff.md), which is regarded as "open" by some definition of the term. The name was apparently inspired by the book [The Meaning of Liff](https://en.wikipedia.org/wiki/The_Meaning_of_Liff) by Douglas Adams and John Lloyd.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | decodes the picture: its source reads the pixels; some kinds of plane refused |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Layered_Image_File_Format)
- [OpenLab site](http://www.perkinelmer.com/pages/020/cellularimaging/products/openlab.xhtml)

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
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/LIFF), CC0
- `sources/p3/bf/OpenlabReader.java` (survey file; public link needed) (github.com/ome/bioformats)
