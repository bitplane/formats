---
id: v-flash-ptx
name: "V.Flash PTX"
also_known_as: []
kinds: ["raster"]
extensions: ["ptx"]
mime_types: []
platforms: []
developers: ["VTech"]
first_released: "2006"
date_basis: "estimate, with a sourced limit of >=2006"
registry_ids:
  just_solve: "V.Flash PTX"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# V.Flash PTX

Pictures from discs for V.Flash, a children's game console by VTech. The format is known from "The Amazing Spider-Man: Countdown To Doom" and may be used by other games too.

## How to recognise it

There is no fixed signature that is safe on its own. The header is 44 bytes long, so files start with the number 44 (`2C 00`), and the bits per pixel are at byte 12.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| FFmpeg | reads 15-bit pictures only; a short decoder with no packing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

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

Numbers have the low byte first.

- A header of 44 bytes gives the place where the pixels start, the width and height (2 bytes each, at 8 and 10) and the bits per pixel (at 12). Width and height come again at the end of the header.
- The pixels follow without packing. In 15-bit pictures each takes 2 bytes, with 5 bits each for red, green and blue.

## Open questions and notes

- The date is a limit: the console came out in September 2006.

## Sources

- Date: <https://en.wikipedia.org/wiki/V.Flash>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/V.Flash_PTX), CC0
- [ffmpeg: `libavcodec/ptx.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/ptx.c)
- [MultimediaWiki: V.Flash PTX](http://wiki.multimedia.cx/index.php?title=V.Flash_PTX)
- [Wikipedia: V.Flash](https://en.wikipedia.org/wiki/V.Flash), for the date
- [FFmpeg: `libavcodec/ptx.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/ptx.c)
