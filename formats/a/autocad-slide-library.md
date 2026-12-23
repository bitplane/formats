---
id: autocad-slide-library
name: "AutoCAD Slide Library"
also_known_as: []
kinds: ["vector"]
extensions: ["slb"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Autodesk"]
first_released: "~1985"
date_basis: "estimate, with a sourced limit of >=1982"
registry_ids:
  just_solve: "AutoCAD Slide Library"
  pronom: ["x-fmt/104"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# AutoCAD Slide Library

AutoCAD Slide Library is a simple container format for multiple [AutoCAD Slide](../a/autocad-slide.md) images.

## How to recognise it

The file starts with the text `AutoCAD Slide Library 1.0` and the bytes `0D 0A 1A 00`. The extension is `.slb`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | not found | The only version; described for AutoCAD Release 9 and later | [Autodesk](https://web.archive.org/web/2005/http://www.autodesk.com/techpubs/autocad/acadr14/dxf/slide_library_file_format_al_u05_b.htm), [x-fmt/104](https://pronom.nationalarchives.gov.uk/x-fmt/104) |

## What opens it

| Program | What it does |
|---|---|
| netpbm sldtoppm -lib | decodes the picture |
| deark | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Autodesk: Slide library file format](https://web.archive.org/web/2005/http://www.autodesk.com/techpubs/autocad/acadr14/dxf/slide_library_file_format_al_u05_b.htm), archived copy

### More links

- [Slide Library File Format](https://www.autodesk.com/techpubs/autocad/acadr14/dxf/slide_library_file_format_al_u05_b.htm) (the site refuses automated readers; not checked)

## Samples

- [dexvert samples: autoCADSlideLibrary](https://sembiance.com/fileFormatSamples/archive/autoCADSlideLibrary/)

## Original software

None recorded yet.

## Related formats

- [AutoCAD Slide](../a/autocad-slide.md): the pictures inside

## Technical specification

From Autodesk's description. The header has 32 bytes: the text above, filled with zeros. A list follows with 36 bytes for each slide: its name (32 bytes, ending in a zero byte) and its place in the file (4 bytes, little-endian). An empty name ends the list. Each entry points to a complete slide file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/AutoCAD>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AutoCAD_Slide_Library), CC0
- <https://netpbm.sourceforge.net/doc/sldtoppm.html>
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- [Autodesk: Slide library file format](https://web.archive.org/web/2005/http://www.autodesk.com/techpubs/autocad/acadr14/dxf/slide_library_file_format_al_u05_b.htm), archived copy
