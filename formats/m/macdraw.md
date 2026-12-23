---
id: macdraw
name: "MacDraw"
also_known_as: []
kinds: ["vector"]
extensions: ["pict", "drw"]
mime_types: []
platforms: ["Macintosh"]
developers: ["Apple Inc."]
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "MacDraw"
  pronom: []
  wikidata: ["Q785154"]
  loc: []
  dexvert: ["macDraw"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# MacDraw

MacDraw (later ClarisDraw) is a vector-based drawing program for the Macintosh. It was based on LisaDraw for the earlier Apple Lisa computer. Versions were called MacDraw II and MacDraw Pro.

EazyDraw 6.0.3 Retro, a program that will run on current Macs as of 2014, can load the old MacDraw files.

## How to recognise it

MacDraw version 0.* header begins with ascii `MD`

MacDraw version 1.* header begins with ascii `DRWGMD`

MacDraw II header begins with ascii `DRWG`

MacDraw Pro header begins with ascii `dDocD2`

Names other tools give it: `MacDraw drawing`, `MacDraw II drawing`, `MacDraw Pro drawing`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| vibe2svg (AI-written decoder in dexvert) | decodes the picture |
| libmwaw (LibreOffice import library) | decodes the picture: MacDraw v0-v1, MacDraw II v1.0-v1.1, MacDraw Pro v1 |
| soffice | separate converter |
| macDrawPICTExtract | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/MacDraw)
- [MacDraw and ClarisDraw FAQ](http://lowendmac.com/2014/macdraw-faq/)
- [Archived - Convert2DOS Read Me](http://support.apple.com/kb/TA43906?viewlocale=en_US)

## Samples

- [dexvert samples: macDraw](https://sembiance.com/fileFormatSamples/image/macDraw/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MacDraw>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MacDraw), CC0
- [dexvert: `src/format/image/macDraw.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/macDraw.js)
- <https://raw.githubusercontent.com/deepin-community/libmwaw/master/inc/libmwaw/MWAWDocument.hxx>
