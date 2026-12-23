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
status: draft
needs: ["versions", "specification"]
---

# ICEDraw

iCEDraw (also spelled iCE Draw) format is a character graphics format associated with the [ANSI Art](../a/ansi-art.md) community, and the iCEView software.

## How to recognise it

According to FFmpeg, iCEDraw files begin with bytes `04 31 2e 34 00 00 00 00 4f 00`.

Names other tools give it: `iCEDraw graphic`, `iCE Draw File (idf)`, `deark: icedraw`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ffmpeg | decodes the picture |
| abydosconvert | decodes the picture: marked "Yes" on its own list |
| ansilove | decodes the picture: .IDF with its own letters and colours is in its documentation |
| textmode2png | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [FFmpeg](https://fileformats.archiveteam.org/wiki/FFmpeg) (codec named "idf")
- [Ansilove](https://www.ansilove.org/)
- [iCEView](http://archive.scene.org/pub/resources/graphics/icev066.zip)
See also [ANSI Art](../a/ansi-art.md).

## Documentation

None found yet.

## Samples

- [ICE-9605.IDF](http://sixteencolors.net/pack/ice9605a/ICE-9605.IDF)
  - Also available at [ice9605a](http://bbs.ninja/pack/ice9605a/)
- [SQ-FORCE.IDF](http://sixteencolors.net/pack/ice9511a/SQ-FORCE.IDF)
  - Also available at [ice9511a](http://bbs.ninja/pack/ice9511a/)
- [dexvert samples: iCEDraw](https://sembiance.com/fileFormatSamples/image/iCEDraw/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ICEDraw>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ICEDraw), CC0
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [abydos' format list](http://snisurset.net/code/abydos/)
- `sources/p3/misc/ansilove.md` (survey file; public link needed) (github.com/ansilove/ansilove)
- [dexvert: `src/format/image/iCEDraw.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/iCEDraw.js)
