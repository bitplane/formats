---
id: cdxl
name: "CDXL"
also_known_as: []
kinds: ["animation"]
extensions: ["cdxl", "xl"]
mime_types: []
platforms: ["Amiga"]
developers: ["Commodore"]
first_released: "<=1991"
date_basis: "sourced limit: the date of the manual of the CDXL Toolkit"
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
- [CDTV CDXL Toolkit, developer documentation](https://archive.org/details/cdtv-cdxl-toolkit-developer-documentation), version 1.0, October 1991

## Samples

- [FFmpeg's samples](http://samples.ffmpeg.org/game-formats/cdxl/)
- [Aminet search](http://aminet.net/search?query=cdxl)

## Original software

- [CDXL Toolkit, documentation](https://archive.org/details/cdtv-cdxl-toolkit-developer-documentation), version 1.0, October 1991, for developers of programs for the CDTV

This is only the manual. In December 2026 archive.org was searched for the toolkit itself, without a result.

## Related formats

- [ILBM](../i/ilbm.md): uses the same bit planes and HAM colours
- [ANIM](../i/iff-anim.md): another film format for the Amiga

## Technical specification

From MultimediaWiki. Numbers are big-endian. Each frame has a header of 32 bytes, a palette, the picture and the sound. | Offset | Size | Field |
| ---: | ---: | --- |
| 0 | 1 | kind |
| 1 | 1 | way of coding, see below |
| 2 | 4 | size of this frame, with the header |
| 6 | 4 | size of the frame before; 0 in the first |
| 10 | 4 | number of the frame, from 1 |
| 14 | 2 + 2 | width, height |
| 19 | 1 | bit planes |
| 20 | 2 | size of the palette in bytes |
| 22 | 2 | size of the sound in bytes, for one channel |
| 24 | 2 | samples per second, used by ffmpeg |

In the byte at 1, the lowest 3 bits are the coding: 0 palette colours, 1 HAM. Bit 4 means stereo sound. The highest 3 bits are the order of the data (hexadecimal): `00` one whole plane after the other, `80` for each row all its planes, `20` whole pixels. ffmpeg doesn't read `40` and `C0`, which have planes of bytes. Each row of a plane is filled up to a multiple of 16 pixels. The first plane is the lowest bit. In HAM with 6 planes the upper 2 bits mean: 0 a palette colour, 1 new blue, 2 new red, 3 new green, with the lower 4 bits as the value. With 8 planes there are 6 bits, which replace the upper 6 of the colour. Each row starts with colour 0.
 A colour has 2 bytes with 4 bits each for red, green and blue. In files of kind 0 ffmpeg takes 3 bytes per colour. The coding can be palette colours, HAM (a trick of the Amiga for more colours), YUV or DCTV. The sound is plain, 8 bits.

## Open questions and notes

None recorded yet.

## Sources

- Date: [manual of the CDXL Toolkit](https://archive.org/details/cdtv-cdxl-toolkit-developer-documentation) (October 1991); [Wikipedia](https://en.wikipedia.org/wiki/CDXL) (made in the late 1980s and early 1990s for the CDTV; the patent is from March 1994)
- [ffmpeg: `libavcodec/cdxl.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/cdxl.c)
- [MultimediaWiki: CDXL](https://wiki.multimedia.cx/index.php/CDXL)
