---
id: iplab
name: "IPLab"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["ipl"]
mime_types: []
platforms: []
developers: []
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "IPLab"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification", "samples"]
---

# IPLab

IPLab (Image Processing Lab) is image software apparently used in scientific applications, producing image files with a .ipl extension that are apparently raster images and can have multiple images in a file. This is one of the formats that is spottily documented online, with a few scattered references (and one can never be sure that they're even all to the same software; "Image Processing Lab" is a pretty generic name).

The format was developed by Scanalytics for use with advanced digital microscopes.

The software from AForce.NET called IPLab is definitely unrelated. It is written in C# and relies on the built in system classes for loading images.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | decodes the picture: its source reads the pixels |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [IPLab Reader (Java code)](https://imagej.nih.gov/ij/plugins/iplab-reader.html)
- [More IPLab reading code](http://www.mathworks.com/matlabcentral/fileexchange/22300-reads-an-ipl--iplab--file-and-returns-images-it-contains)
- [IPLab download](http://image-processing-lab.software.informer.com/2.8/)
- [IPLab GitHub](https://github.com/andrewkirillov/iplab)
- [IPLab brochure](http://www.meyerinst.com/html/biosciences/iplab/iplab/IPLab_VIEW-me.pdf)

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
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/IPLab), CC0
- `sources/p3/bf/IPLabReader.java` (survey file; public link needed) (github.com/ome/bioformats)
