---
id: xar-vector-graphics
name: "Xar (vector graphics)"
also_known_as: ["Xara Flare"]
kinds: ["vector"]
extensions: ["xar", "web"]
mime_types: ["application/vnd.xara"]
platforms: ["Windows"]
developers: ["Xara"]
first_released: "1997"
date_basis: "sourced"
registry_ids:
  just_solve: "Xar (vector graphics)"
  pronom: ["fmt/922"]
  wikidata: []
  loc: []
  dexvert: ["xara"]
opened_by: "open tool"
status: researched
needs: []
---

# Xar (vector graphics)

Xar is a vector graphics file format developed by Xara as an open standard, and used by some of their products such as Xara X (now named Xara Photo & Graphic Designer). It was originally named Flare. It is also known by a number of other names containing the word Xara.

## How to recognise it

Files begin with bytes `'X' 'A' 'R' 'A' 0xA3 0xA3 0x0D 0x0A`.

Names other tools give it: `Xara graphics file`, `Corel Xara Web document`, `Xara drawing`, `Xara :xar:`.

## Versions and variants

| Name | Date | What changed |
|---|---|---|
| Flare, `.web` | 1997 | first published |
| Xar, `.xar` | 2004 | new name; more kinds of records since |

New kinds of records are added without a new version number, and older programs skip what they don't know. `.wix` is the same drawing as text. PRONOM has one entry, [fmt/922](https://pronom.nationalarchives.gov.uk/fmt/922).

## What opens it

| Program | What it does |
|---|---|
| vibe2svg (AI-written decoder in dexvert) | decodes the picture |
| uniconvertor | reads |
| XnView | stored pictures only |
| graphicWorkshopProfessional (run by dexvert, win7) | another old program |
| tomsViewer (run by dexvert, win7) | another old program |
| Xara programs | read and write it as their own format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Xara Specifications](http://site.xara.com/support/docs/webformat/spec/) → [XarLib](http://site.xara.com/support/docs/webformat/spec/XarLib.zip)
- [Scribus](../s/scribus.md)

## Documentation

- [Xar Format Specification](https://web.archive.org/web/20141208071325/http://site.xara.com/support/docs/webformat/spec/XARFormatDocument.pdf), archived copy, 2007

## Samples

- [Xara.xar](https://web.archive.org/web/20091214181400/http://site.xara.com:80/news/august07/xara.xar)
- [dexvert samples: xara](https://sembiance.com/fileFormatSamples/image/xara/)

## Original software

None recorded yet.

## Related formats

- [SVG](../s/scalable-vector-graphics.md): the open web format with the same aim
- [Xara palette](../x/xara-palette.md): the colour books of the program

## Technical specification

Low byte first. After the eight-byte signature comes a list of records. Each has a number for its kind, a length and its data. The first record is the file header and the last one marks the end. Special records say which objects belong inside others, so the list forms a tree. Shapes, colours, text and effects are all records. Pictures inside are stored as [JPEG](../j/jpeg.md) or [PNG](../p/png.md). Most of the file can be packed with zlib.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Xar_(vector_graphics)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Xar_(vector_graphics)), CC0
- [dexvert: `src/format/image/xara.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/xara.js)
- [Xar Format Specification](https://web.archive.org/web/20141208071325/http://site.xara.com/support/docs/webformat/spec/XARFormatDocument.pdf)
- <https://en.wikipedia.org/wiki/Xara_Flare>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 490
