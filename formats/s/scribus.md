---
id: scribus
name: "Scribus"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["sla", "scd"]
mime_types: ["application/vnd.scribus"]
platforms: []
developers: ["The Scribus Team"]
first_released: "2001"
date_basis: "sourced"
registry_ids:
  just_solve: "Scribus"
  pronom: ["fmt/1091"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Scribus

Scribus is an open source desktop publishing application. It has a native Scribus Document format (SLA; SCD in older versions), among other native formats. It also supports many other DTP formats, vector graphics formats, and similar formats.

SLA format is based on [XML](https://fileformats.archiveteam.org/wiki/XML).

## How to recognise it

XML text whose main element is `SCRIBUS` or, in newer files, `SCRIBUSUTF8NEW`. It may be packed with gzip (PRONOM).

## Versions and variants

PRONOM keeps all versions under [fmt/1091](https://pronom.nationalarchives.gov.uk/fmt/1091). Scribus itself came out on 16 June 2001; its latest version was 1.6.7 in October 2026. No list of changes to the format could be read.

## What opens it

| Program | What it does |
|---|---|
| Scribus (open source) | reads and writes; it is the original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [File Format Specification for Scribus 1.4](http://wiki.scribus.net/canvas/File_Format_Specification_for_Scribus_1.4)

### More links

- [Scribus website](http://www.scribus.net/)
- [Scribus wiki](http://wiki.scribus.net/canvas/Scribus)
- [List of Scribus file formats](http://wiki.scribus.net/canvas/File_types_and_resources_used_by_Scribus)
- [Scribus](https://en.wikipedia.org/wiki/Scribus)
- [XML Processing of SLA Files](https://web.archive.org/web/20140327060728/http://www.thomas-zastrow.de/scribus/AutomatisationOfSLA.pdf) (archived copy)

## Samples

- [dexvert samples: scribus](https://sembiance.com/fileFormatSamples/document/scribus/)

## Original software

- [Scribus](http://www.scribus.net/), open source

## Related formats

- [Scribus colour swatches](../s/scribus-color-swatches.md): the palettes of the program

## Technical specification

An XML file that describes the pages, frames, colours and text of a document.

What the ArchiveTeam wiki says:

### Supported formats

Scribus 1.5.1[2015-12-20] claims to read the following formats:
- Scribus Document
- [Windows Metafile](../w/windows-metafile.md)
- Uniconvertor Import
- [Scalable Vector Graphics](../s/scalable-vector-graphics.md)
- [OpenOffice.org 1.x Draw](../s/sxd.md) (.sxd)
- [Microsoft XPS](https://fileformats.archiveteam.org/wiki/OpenXPS)
- [Open XML Paper](https://fileformats.archiveteam.org/wiki/OpenXPS)
- [Xfig](../f/fig.md)
- [XARA](../x/xar-vector-graphics.md)
- [WordPerfect Graphics](../w/wordperfect-graphics.md)
- [Visio](../v/visio.md)
- VIVA Designer XML
- SVM (StarView MetaFile) (.svm)
- Kivio Stencils (.sml)
- [Dia](../d/dia.md) Shapes (.shape)
- [Microsoft Publisher](https://fileformats.archiveteam.org/wiki/Microsoft_Publisher)
- [PageMaker](https://fileformats.archiveteam.org/wiki/PageMaker)
- [PDF](https://fileformats.archiveteam.org/wiki/PDF)
- [Encapsulated PostScript](../e/encapsulated-postscript.md)
- [PostScript](https://fileformats.archiveteam.org/wiki/PostScript)
- [Macintosh Pict](../p/pict.md)
- [iWorks Pages](https://fileformats.archiveteam.org/wiki/Pages) (.pages)
- [ODF Drawing](../o/opendocument-drawing.md)
- [ODF Presentation](https://fileformats.archiveteam.org/wiki/OpenDocument_Presentation)
- [Adobe Indesign IDML](https://fileformats.archiveteam.org/wiki/IDML) (.idml)
- [Adobe Indesign IDMS](https://fileformats.archiveteam.org/wiki/IDML) (.idms)
- [FreeHand](../f/freehand.md)
- [Enhanced Metafile](../e/enhanced-metafile.md)
- [Micrografx Draw](../m/micrografx-draw.md) (.drw)
- [Calamus Vector Graphic](../c/calamus-vector-graphic.md)
- [Computer Graphics Metafile](../c/cgm.md)
- [CorelDRAW](../c/coreldraw.md)
- [Adobe Illustrator](../a/adobe-illustrator-artwork.md)

## Open questions and notes

- The specification on the Scribus wiki was not read for this page: the wiki has a check that keeps out automated readers.

## Sources

- Date: <https://en.wikipedia.org/wiki/Scribus>; [Wikidata](https://www.wikidata.org/wiki/Q8295) gives 2003
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Scribus), CC0
- <https://raw.githubusercontent.com/scribusproject/scribus/master/README>
- <https://pronom.nationalarchives.gov.uk/fmt/1091>
- <https://en.wikipedia.org/wiki/Scribus>
