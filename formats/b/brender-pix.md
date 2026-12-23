---
id: brender-pix
name: "BRender PIX"
also_known_as: ["BRender pixelmap"]
kinds: ["texture"]
extensions: ["pix"]
mime_types: []
platforms: []
developers: ["Argonaut Games"]
first_released: "~1993"
date_basis: "estimate, with a sourced limit of <=1997"
registry_ids:
  just_solve: "BRender PIX"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["brenderPIX"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "original software"]
---

# BRender PIX

BRender PIX is a raster image format associated with the BRender 3D graphics engine from Argonaut Games.

## How to recognise it

PIX files begin with (hex) bytes `00 00 00 12 00 00 00 08 00 00 00 02 00 00 00 02`.

Names other tools give it: `BRender PIX bitmap`, `BRender PIX image (brender_pix)`.

## Versions and variants

One version is known. The format number in the header says how pixels are stored.

## What opens it

| Program | What it does |
|---|---|
| ffmpeg | decodes the picture: palette, 15 to 24-bit, grey and with transparency |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

- [FFmpeg: `brenderpix.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/brenderpix.c), a reader
### More links
- [BRender web site](http://web.archive.org/web/19970524151531/http://www.argonaut.com/brender/index.html), archived copy from 1997
- [Argonaut Games](https://en.wikipedia.org/wiki/Argonaut_Games)

## Samples

- <http://cd.textfiles.com/cdaction/cdaction20b/IWAR/BRENDER/DAT/>
- [dexvert samples: brenderPIX](https://sembiance.com/fileFormatSamples/image/brenderPIX/)

## Original software

None recorded yet.

## Related formats

None found yet.

## Technical specification

From FFmpeg's source. Numbers are big-endian. After the 16 bytes at the start the file is made of chunks, each with a kind and a length of 4 bytes. Kind `03` or `3D` is a header: format (1 byte), two unknown bytes, width and height (2 bytes each), and more that the reader skips. Kind `21` is data, after 8 further bytes.

| Format | Pixels |
|---|---|
| 3 | 256 colours |
| 4, 5 | 15 and 16 bits |
| 6 | red, green, blue |
| 7, 8 | the same with a fourth byte: unused, or transparency |
| 18 | grey and transparency |

A palette, if there is one, is a second pair of header and data between the picture's header and its data. Without one, the usual palette of BRender applies.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/BRender_PIX>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BRender_PIX), CC0
- [ffmpeg: `libavcodec/brenderpix.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/brenderpix.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 74
- [FFmpeg: `brenderpix.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/brenderpix.c)
