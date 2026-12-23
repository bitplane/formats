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
status: researched
needs: []
---

# Scalable Vector Graphics

Scalable Vector Graphics (SVG) is an [XML](https://fileformats.archiveteam.org/wiki/XML)-based format for drawings, made by the World Wide Web Consortium (W3C). Web browsers can show it.

## How to recognise it

A text file whose main element is `svg`. TrID looks for `<svg `, `<?xml ` or `<!DOCTYPE svg ` at the start. An `.svgz` file is the same text packed with gzip.

## Versions and variants

| Version | Date | What changed | PRONOM |
|---|---|---|---|
| 1.0 | 4 September 2001 | first version | [fmt/91](https://pronom.nationalarchives.gov.uk/fmt/91) |
| 1.1 | 14 January 2003 | split into modules; little else changed | [fmt/92](https://pronom.nationalarchives.gov.uk/fmt/92) |
| Tiny and Basic 1.1 | 14 January 2003 | smaller versions of 1.1 for mobile devices | |
| Tiny 1.2 | 22 December 2008 | adds multimedia, such as video and sound | [fmt/413](https://pronom.nationalarchives.gov.uk/fmt/413) |
| 1.1, second edition | 16 August 2011 | update of 1.1 | |
| 2 | not final | candidate recommendation since 15 September 2016; latest draft 6 October 2026 | |

`.svgz` files are [x-fmt/109](https://pronom.nationalarchives.gov.uk/x-fmt/109). Dates from [Wikipedia](https://en.wikipedia.org/wiki/SVG) and the [W3C](https://www.w3.org/TR/SVG2/).

## What opens it

| Program | What it does |
|---|---|
| [pillow-lunasvg](https://pypi.org/project/pillow-lunasvg/) (Pillow plugin) | reads |
| ImageMagick | reads and writes |
| netpbm svgtopam | decodes the picture |
| ffmpeg | decodes the picture |
| XnView | needs a closed or Windows-only part |
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |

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

- [PGML](../p/precision-graphics-markup-language.md): an earlier proposal to the W3C
- [SVGB](../s/svgb.md): a binary form for Symbian phones
- [Symbian NVG](../s/symbian-nvg.md): a binary form for later Symbian phones

## Technical specification

Shapes, text and pictures are XML elements. They can be grouped, moved, turned, styled and animated. Curves are written as short commands in the `d` attribute of a `path` element.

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
- <https://en.wikipedia.org/wiki/SVG>
- <https://www.w3.org/TR/SVG2/>
