---
id: xar-vector-graphics
name: "Xar (vector graphics)"
also_known_as: ["Xara Flare"]
kinds: ["vector"]
extensions: ["xar", "web"]
mime_types: ["application/vnd.xara"]
platforms: []
developers: []
first_released: "1997"
date_basis: "sourced"
registry_ids:
  just_solve: "Xar (vector graphics)"
  pronom: ["fmt/922"]
  wikidata: []
  loc: []
  dexvert: ["xara"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# Xar (vector graphics)

Xar is a vector graphics file format developed by Xara as an open standard, and used by some of their products such as Xara X (now named Xara Photo & Graphic Designer). It was originally named Flare. It is also known by a number of other names containing the word Xara.

## How to recognise it

Files begin with bytes `'X' 'A' 'R' 'A' 0xA3 0xA3 0x0D 0x0A`.

Names other tools give it: `Xara graphics file`, `Corel Xara Web document`, `Xara drawing`, `Xara :xar:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Xar Image Format | not given | [fmt/922](https://pronom.nationalarchives.gov.uk/fmt/922) |

## What opens it

| Program | What it does |
|---|---|
| vibe2svg (AI-written decoder in dexvert) | decodes the picture |
| uniconvertor | decodes the picture: its translator turns XAR records into drawing objects |
| XnView | stored pictures only |
| graphicWorkshopProfessional (run by dexvert, win7) | another old program |
| tomsViewer (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Xara Specifications](http://site.xara.com/support/docs/webformat/spec/) → [XarLib](http://site.xara.com/support/docs/webformat/spec/XarLib.zip)
- [Scribus](../s/scribus.md)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

- [Xara Specifications](http://site.xara.com/support/docs/webformat/spec/) → [Xar Format Specification](http://site.xara.com/support/docs/webformat/spec/XARFormatDocument.pdf)

### More links

- [Xara Flare](https://en.wikipedia.org/wiki/Xara_Flare)
- [Xara Photo & Graphic Designer](https://en.wikipedia.org/wiki/Xara_Photo_%26_Graphic_Designer)
- [Xara website](http://www.xara.com/us/)

## Samples

- [Xara.xar](https://web.archive.org/web/20091214181400/<http://site.xara.com:80/news/august07/xara.xar)>
- [dexvert samples: xara](https://sembiance.com/fileFormatSamples/image/xara/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Xar_(vector_graphics)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Xar_(vector_graphics)), CC0
- [dexvert: `src/format/image/xara.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/xara.js)
- `sources/p3/misc/uc_xar_translators.py` (survey file; public link needed) (github.com/sk1project/uniconvertor)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 490
