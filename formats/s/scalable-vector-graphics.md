---
id: scalable-vector-graphics
name: "Scalable Vector Graphics"
also_known_as: []
kinds: ["vector"]
extensions: ["svg", "svgz"]
mime_types: ["image/svg+xml"]
platforms: []
developers: ["World Wide Web Consortium"]
first_released: "2001"
date_basis: "sourced"
registry_ids:
  just_solve: "Scalable Vector Graphics"
  pronom: ["fmt/91", "fmt/92", "x-fmt/109", "fmt/413"]
  wikidata: []
  loc: ["fdd000515"]
  dexvert: ["svg"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# Scalable Vector Graphics

Scalable Vector Graphics (SVG) is an [XML](https://fileformats.archiveteam.org/wiki/XML)-based method for storing [vector images](../s/spectrum-512.md).

## How to recognise it

Names other tools give it: `SVG Scalable Vector Graphics image`, `Scalable Vector Graphics`, `SVG XML document`, `image/svg+xml`, `piped svg sequence (svg_pipe)`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Scalable Vector Graphics Compressed | not given | [x-fmt/109](https://pronom.nationalarchives.gov.uk/x-fmt/109) |
| Scalable Vector Graphics | 1.0 | [fmt/91](https://pronom.nationalarchives.gov.uk/fmt/91) |
| Scalable Vector Graphics | 1.1 | [fmt/92](https://pronom.nationalarchives.gov.uk/fmt/92) |
| Scalable Vector Graphics Tiny | 1.2 | [fmt/413](https://pronom.nationalarchives.gov.uk/fmt/413) |

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads |
| ImageMagick | reads and writes |
| netpbm svgtopam | decodes the picture |
| ffmpeg | decodes the picture |
| XnView | needs a closed or Windows-only part |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Inkscape](https://inkscape.org/en/)
- [pdf2svg (in JavaScript)](https://github.com/pramodhkp/pdf2svg/)
- Most modern web browsers can display SVG files.
- [svg2png](https://github.com/Xelitan/svg2png) - simple command line that converts SVG to JPG/PNG/BMP/PNM

## Documentation

- [Scalable Vector Graphics (SVG)](http://www.w3.org/TR/SVG/)
  - [Scalable Vector Graphics (SVG) 2](http://www.w3.org/TR/SVG2/)
    - [Scalable Vector Graphics (SVG) 2](http://www.w3.org/TR/2012/WD-SVG2-20120828/) (2012-08-28, W3C Working Draft)
  - [Scalable Vector Graphics (SVG) 1.1](http://www.w3.org/TR/SVG11/)
    - [Scalable Vector Graphics (SVG) 1.1 (Second Edition)](http://www.w3.org/TR/2011/REC-SVG11-20110816/) (2011-08-16, W3C Recommendation)
    - [Scalable Vector Graphics (SVG) 1.1 (First Edition)](http://www.w3.org/TR/2003/REC-SVG11-20030114/) (2003-01-14, W3C Recommendation)
  - Scalable Vector Graphics (SVG) 1.0
    - [Scalable Vector Graphics (SVG) 1.0](http://www.w3.org/TR/2001/REC-SVG-20010904/) (2001-09-04, W3C Recommendation)

#### Mobile Profiles

- SVG Tiny
  - [Scalable Vector Graphics (SVG) Tiny 1.2](http://www.w3.org/TR/SVGTiny12/)
    - [Scalable Vector Graphics (SVG) Tiny 1.2](http://www.w3.org/TR/2008/REC-SVGTiny12-20081222/) (2008-12-22, W3C Recommendation)
- [Mobile SVG Profiles: SVG Tiny and SVG Basic](http://www.w3.org/TR/SVGMobile/)
  - [Scalable Vector Graphics (SVG) Tiny 1.2](http://www.w3.org/TR/SVGMobile12/)
  - [Mobile SVG Profiles: SVG Tiny and SVG Basic 1.1](http://www.w3.org/TR/SVGMobile11/)
    - [Mobile SVG Profiles: SVG Tiny and SVG Basic 1.1](http://www.w3.org/TR/2003/REC-SVGMobile-20030114/) (2003-01-14, W3C Recommendation)

### More links

- [Scalable Vector Graphics](https://en.wikipedia.org/wiki/Scalable_Vector_Graphics)
- [W3C SVG Working Group](http://www.w3.org/Graphics/SVG/)
- [SVG Current Status](http://www.w3.org/standards/techs/svg)
- [SVG 2 Preservation Status (Library of Congress)](https://www.loc.gov/preservation/digital/formats/fdd/fdd000517.shtml)

## Samples

- [dexvert samples: svg](https://sembiance.com/fileFormatSamples/image/svg/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Examples

The following is an example of a simple SVG file:

`
  <svg xmlns="<http://www.w3.org/2000/svg"> version="1.1">
    <circle cx="100" cy="50" r="40" stroke="black" stroke-width="2" fill="red" />
  </svg>
`

## Open questions and notes

- ImageMagick draws with its own renderer unless librsvg or Inkscape is present

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Scalable_Vector_Graphics>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Scalable_Vector_Graphics), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 397
- [im: `coders/svg.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/svg.c)
