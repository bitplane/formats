---
id: brender-pix
name: "BRender PIX"
also_known_as: []
kinds: ["texture"]
extensions: ["pix"]
mime_types: []
platforms: []
developers: []
first_released: "~1993"
date_basis: "estimate, with a sourced limit of <=1997"
registry_ids:
  just_solve: "BRender PIX"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["brenderPIX"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# BRender PIX

BRender PIX is a raster image format associated with the BRender 3D graphics engine from Argonaut Games.

## How to recognise it

PIX files begin with (hex) bytes `00 00 00 12 00 00 00 08 00 00 00 02 00 00 00 02`.

Names other tools give it: `BRender PIX bitmap`, `BRender PIX image (brender_pix)`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ffmpeg | decodes the picture: palette, 15 to 24-bit, grey and with transparency |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [FFmpeg](https://fileformats.archiveteam.org/wiki/FFmpeg)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (Claims to support BRender PIX, but we could not confirm.)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

### More links

- [1997 archive of BRender web site](http://web.archive.org/web/19970524151531/<http://www.argonaut.com/brender/index.html)>
- [Argonaut Games](https://en.wikipedia.org/wiki/Argonaut_Games)

## Samples

- <http://cd.textfiles.com/cdaction/cdaction20b/IWAR/BRENDER/DAT/>
- [dexvert samples: brenderPIX](https://sembiance.com/fileFormatSamples/image/brenderPIX/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/BRender_PIX>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BRender_PIX), CC0
- [ffmpeg: `libavcodec/brenderpix.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/brenderpix.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 74
