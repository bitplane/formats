---
id: icedraw
name: "ICEDraw"
also_known_as: []
kinds: ["text or character art"]
extensions: ["idf"]
mime_types: []
platforms: []
developers: []
first_released: "~1995"
date_basis: "sourced"
registry_ids:
  just_solve: "ICEDraw"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["iCEDraw"]
opened_by: "open tool"
status: researched
needs: ["date", "specification", "original software"]
---

# ICEDraw

iCEDraw (also spelled iCE Draw) format is a character graphics format associated with the [ANSI Art](../a/ansi-art.md) community, and the iCEView software.

## How to recognise it

According to FFmpeg, iCEDraw files begin with bytes `04 31 2e 34 00 00 00 00 4f 00`.

Names other tools give it: `iCEDraw graphic`, `iCE Draw File (idf)`, `deark: icedraw`.

## Versions and variants

Known files are for version 1.4: the first bytes say `1.4`.

## What opens it

| Program | What it does |
|---|---|
| FFmpeg | decodes the picture |
| Ansilove | decodes the picture, with the file's own letters and colours |
| abydos | decodes the picture |
| textmode2png | separate converter |
| [iCEView](http://archive.scene.org/pub/resources/graphics/icev066.zip) | viewer |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Ansilove](https://github.com/ansilove/ansilove)

## Samples

- [ICE-9605.IDF](http://sixteencolors.net/pack/ice9605a/ICE-9605.IDF)
  - Also available at [ice9605a](http://bbs.ninja/pack/ice9605a/)
- [SQ-FORCE.IDF](http://sixteencolors.net/pack/ice9511a/SQ-FORCE.IDF)
  - Also available at [ice9511a](http://bbs.ninja/pack/ice9511a/)
- [dexvert samples: iCEDraw](https://sembiance.com/fileFormatSamples/image/iCEDraw/)

## Original software

None found yet.

## Related formats

- [ANSI Art](../a/ansi-art.md): the family of formats

## Technical specification

Text in 16 colours. The file has its own letter shapes and its own colours (Ansilove). The exact layout was not written down in this pass.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ICEDraw>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ICEDraw), CC0
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [abydos' format list](http://snisurset.net/code/abydos/)
- [dexvert: `src/format/image/iCEDraw.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/iCEDraw.js)
- [Ansilove](https://github.com/ansilove/ansilove)
