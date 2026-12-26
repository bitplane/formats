---
id: calamus-vector-graphic
name: "Calamus Vector Graphic"
also_known_as: ["CVG"]
kinds: ["vector"]
extensions: ["cvg"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["DMC GmbH", "invers Software"]
first_released: ">=1987"
date_basis: "sourced"
registry_ids:
  just_solve: "Calamus Vector Graphic"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["cvg"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# Calamus Vector Graphic

Drawings of the desktop publishing program Calamus for the Atari ST. DMC first released the program in 1987.

## How to recognise it

CVG files begin with the ASCII signature "`CALAMUSCVG`".

Names other tools give it: `Calamus Vector Graphic`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| scribus | decodes the picture: its source draws lines, curves and groups |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Scribus](../s/scribus.md)

## Documentation

- [Scribus: `importcvg.cpp`](https://raw.githubusercontent.com/scribusproject/scribus/master/scribus/plugins/import/cvg/importcvg.cpp), a reader

## Samples

- <http://cd.textfiles.com/geminiatari/FILES/GRAPHICS/CVG/>
- <http://www.calamus.net/download/logos.php?lan=en>
- [dexvert samples: cvg](https://sembiance.com/fileFormatSamples/image/cvg/)

## Original software

None recorded yet.

## Related formats

- [Calamus Raster Graphic](../c/calamus-raster-graphic.md): pictures of the same program
- [Calamus document](../c/calamus-vector-document.md)

## Technical specification

From Scribus's source. Numbers are big-endian. After the 10 letters at the start come a version and the size of the page. The rest is a list of objects, each with a kind and a length. An object has a place and size, a colour for the fill and one for the line, and the width of the line. Then come steps: 0 moves the pen, 1 draws a line, 2 draws a curve with two control points, and 15 ends the object. A group holds other objects.

## Open questions and notes

- A description from the "ataripf" collection, linked by the wiki, no longer opens; the server says that its file is damaged.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Calamus_Vector_Graphic>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Calamus_Vector_Graphic), CC0
- [Scribus: `importcvg.cpp`](https://raw.githubusercontent.com/scribusproject/scribus/master/scribus/plugins/import/cvg/importcvg.cpp)
