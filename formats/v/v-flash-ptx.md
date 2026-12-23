---
id: v-flash-ptx
name: "V.Flash PTX"
also_known_as: []
kinds: ["raster"]
extensions: ["ptx"]
mime_types: []
platforms: []
developers: []
first_released: "2006"
date_basis: "sourced"
registry_ids:
  just_solve: "V.Flash PTX"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# V.Flash PTX

V.Flash PTX is a raster graphics format associated with the V.Flash game console by VTech.

## How to recognise it

Some or all files begin with `2c 00 00 00 00 00 e0 01`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ffmpeg | decodes the picture: 15-bit RGB only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [FFmpeg](https://fileformats.archiveteam.org/wiki/FFmpeg)
- [Rest7 Online Image Converter](http://imageconverter.rest7.com/)

## Documentation

### More links

- [MultimediaWiki article](http://wiki.multimedia.cx/index.php?title=V.Flash_PTX)
- [V.Flash](https://en.wikipedia.org/wiki/V.Flash)

## Samples

- <http://samples.mplayerhq.hu/game-formats/vdisc/>

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/V.Flash>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/V.Flash_PTX), CC0
- [ffmpeg: `libavcodec/ptx.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/ptx.c)
