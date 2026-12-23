---
id: cdxl
name: "CDXL"
also_known_as: []
kinds: ["animation"]
extensions: ["cdxl", "xl"]
mime_types: []
platforms: ["Amiga"]
developers: ["Commodore"]
first_released: "~1990"
date_basis: "estimate, with a sourced limit of <=1994"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# CDXL

Films for playing straight from a CD on Commodore's Amiga computers. Commodore made the format for the CDTV. The pictures are stored one after the other without packing, each with its piece of sound.

## How to recognise it

There is no signature. Most files start with `01`. The extensions are `.cdxl` and `.xl`.

## Versions and variants

| First byte | Name |
|---|---|
| 0 | Custom |
| 1 | Standard |
| 2 | Special |

## What opens it

| Program | What it does |
|---|---|
| ffmpeg | decodes the picture: some pixel layouts refused |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MultimediaWiki: CDXL](https://wiki.multimedia.cx/index.php/CDXL), with the layout
- [FFmpeg: `cdxl.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/cdxl.c)
- [Wikipedia: CDXL](https://en.wikipedia.org/wiki/CDXL)

## Samples

- [FFmpeg's samples](http://samples.ffmpeg.org/game-formats/cdxl/)
- [Aminet search](http://aminet.net/search?query=cdxl)

## Original software

None recorded yet.

## Related formats

- [ILBM](../i/ilbm.md): uses the same bit planes and HAM colours
- [ANIM](../i/iff-anim.md): another film format for the Amiga

## Technical specification

From MultimediaWiki. Numbers are big-endian. Each frame has a header of 32 bytes, a palette, the picture and the sound. The header has the kind, a byte with the way of coding, the size of this frame and of the one before, the frame's number, width, height, bit planes, and the sizes of palette and sound. A colour has 2 bytes with 4 bits each for red, green and blue. The coding can be palette colours, HAM (a trick of the Amiga for more colours), YUV or DCTV. The sound is plain, 8 bits.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia](https://en.wikipedia.org/wiki/CDXL) (made in the late 1980s and early 1990s for the CDTV; the patent is from March 1994)
- [ffmpeg: `libavcodec/cdxl.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/cdxl.c)
- [MultimediaWiki: CDXL](https://wiki.multimedia.cx/index.php/CDXL)
