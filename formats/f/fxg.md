---
id: fxg
name: "FXG"
also_known_as: []
kinds: ["vector"]
extensions: ["fxg"]
mime_types: []
platforms: []
developers: ["Adobe"]
first_released: "<=2008"
date_basis: "sourced"
registry_ids:
  just_solve: "FXG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fxg"]
opened_by: "open tool"
status: researched
needs: []
---

# FXG

FXG is a vector graphics format developed by Adobe, designed to be highly compatible with Adobe Flash ([SWF](https://fileformats.archiveteam.org/wiki/SWF)).

It is based on [XML](https://fileformats.archiveteam.org/wiki/XML). FXG reportedly stands for Flash XML Graphics.

## How to recognise it

Names other tools give it: `Flash XML Graphics`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | | | Adobe |
| 2.0 | <=2010 | changes to text, among others | Adobe |

## What opens it

| Program | What it does |
|---|---|
| Adobe Illustrator, Photoshop, Flash Builder, Catalyst and Flex | some versions; at least they write it (ArchiveTeam wiki) |
| abydos | decodes the picture; marked "Partial" on its own list |
| [fxg2svg](https://github.com/lirancr/fxg2svg) (Python) | converts to SVG: filled shapes only, no lines |
| Inkscape | only writes (ArchiveTeam wiki) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FXG 2.0](https://sourceforge.net/adobe/flexsdk/wiki/FXG%202.0%20Specification/)
- [FXG 2.0](https://web.archive.org/web/20111003025207/http://opensource.adobe.com/wiki/display/flexsdk/FXG+2.0+Specification) (from archive.org)
- [FXG 1.0](https://web.archive.org/web/20111023160738/http://opensource.adobe.com/wiki/display/flexsdk/FXG+1.0+Specification) (from archive.org)

### More links

- [FXG](https://en.wikipedia.org/wiki/FXG)
- [Illustrator: About FXG](https://helpx.adobe.com/illustrator/using/fxg-format-cs5-5-cs6.html)

## Samples

- [dexvert samples: fxg](https://sembiance.com/fileFormatSamples/image/fxg/)

## Original software

None recorded yet.

## Related formats

- [Scalable Vector Graphics](../s/scalable-vector-graphics.md): FXG's design is close to it

## Technical specification

An XML text file. Its top element is `Graphic`, which holds groups, paths, rectangles, ellipses, lines, text and bitmaps, with fills and strokes. See the specification.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/FXG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FXG), CC0
- [abydos' format list](http://snisurset.net/code/abydos/)
- <https://github.com/lirancr/fxg2svg>
- [Wikipedia: FXG](https://en.wikipedia.org/wiki/FXG)
- [FXG 2.0 specification](https://web.archive.org/web/20111003025207/http://opensource.adobe.com/wiki/display/flexsdk/FXG+2.0+Specification) (archived)
