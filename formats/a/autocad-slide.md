---
id: autocad-slide
name: "AutoCAD Slide"
also_known_as: []
kinds: ["vector"]
extensions: ["sld"]
mime_types: []
platforms: []
developers: []
first_released: "~1983"
date_basis: "estimate, with a sourced limit of >=1982"
registry_ids:
  just_solve: "AutoCAD Slide"
  pronom: ["x-fmt/105"]
  wikidata: []
  loc: []
  dexvert: ["autoCADSlide"]
opened_by: "library"
status: draft
needs: ["date", "versions", "specification"]
---

# AutoCAD Slide

An AutoCAD Slide (or Autodesk Slide) is a screen image from Autodesk/[AutoCAD](https://fileformats.archiveteam.org/wiki/AutoCAD) saved by the MSLIDE command and read by the VSLIDE command. It consists of a header followed by records specifying vector graphics.

See also [AutoCAD Slide Library](../a/autocad-slide-library.md).

## How to recognise it

A Slide file begins with ASCII "`AutoCAD Slide`", followed by `0x0d 0x0a 0x1a 0x00`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| AutoCAD Slide | not given | [x-fmt/105](https://pronom.nationalarchives.gov.uk/x-fmt/105) |

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| netpbm sldtoppm | decodes the picture |
| sldtoppm | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): ppmtoacad, sldtoppm

## Documentation

### More links

- [Overview of slides](http://docs.autodesk.com/ACD/2010/ENU/AutoCAD%202010%20User%20Documentation/index.html?url=WS73099cc142f4875513fb5cd10c4aa30d6b-7fff.htm,topicNumber=d0e396445)

## Samples

- [dexvert samples: autoCADSlide](https://sembiance.com/fileFormatSamples/image/autoCADSlide/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format info

- [Slide file format](http://www.autodesk.com/techpubs/autocad/acadr14/dxf/slide_file_format_al_u05_b.htm)

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/AutoCAD>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AutoCAD_Slide), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/autoCADSlide.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/autoCADSlide.js)
