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
needs: ["date"]
---

# BRender PIX

BRender PIX is a raster image format associated with the BRender 3D graphics engine from Argonaut Games.

## How to recognise it

PIX files begin with (hex) bytes `00 00 00 12 00 00 00 08 00 00 00 02 00 00 00 02`. The text form starts with `*FILE_INFO`.

Names other tools give it: `BRender PIX bitmap`, `BRender PIX image (brender_pix)`.

## Versions and variants

There is an older and a newer header (chunks 3 and 61), and the library can write the same contents as text. The number of the kind in the header says how pixels are stored.

## What opens it

| Program | What it does |
|---|---|
| ffmpeg | decodes the picture: palette, 15 to 24-bit, grey and with transparency |
| XnView | named in its format list, depth unknown |
| [BRender](https://github.com/foone/BRender-v1.3.2) | the original library, now open: loads and saves these files |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows pictures of kinds 4 and 5 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

- [FFmpeg: `brenderpix.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/brenderpix.c), a reader
### More links
- [BRender web site](http://web.archive.org/web/19970524151531/http://www.argonaut.com/brender/index.html), archived copy from 1997
- [Argonaut Games](https://en.wikipedia.org/wiki/Argonaut_Games)
- [BRender 1.3.2, `pmfile.c`](https://github.com/foone/BRender-v1.3.2/blob/d88d0ed41122664b9781015b517db64353e16f19/core/pixelmap/pmfile.c): the maker's own code that reads and writes these files, with the agreement of the former head of Argonaut under the MIT licence
- [BRender 1.3.2, `datafile.c`](https://github.com/foone/BRender-v1.3.2/blob/d88d0ed41122664b9781015b517db64353e16f19/core/fw/datafile.c): the chunks, the binary and the text form
- [BRender 1.3.2, `datafile.h`](https://github.com/foone/BRender-v1.3.2/blob/d88d0ed41122664b9781015b517db64353e16f19/core/fw/datafile.h): the numbers of the chunks
- [BRender 1.3.2, `pixelmap.h`](https://github.com/foone/BRender-v1.3.2/blob/d88d0ed41122664b9781015b517db64353e16f19/core/inc/pixelmap.h): the kinds of pixels
- [Game Extractor, `Viewer_WAD_12_PIX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WAD_12_PIX.java): kinds 4 and 5, in the game Croc: Legend of the Gobbos

## Samples

- <http://cd.textfiles.com/cdaction/cdaction20b/IWAR/BRENDER/DAT/>
- [dexvert samples: brenderPIX](https://sembiance.com/fileFormatSamples/image/brenderPIX/)

## Original software

- [BRender](https://github.com/foone/BRender-v1.3.2), the 3D library of Argonaut, now open source; writes the format

## Related formats

None found yet.
- [BRender model, material and actor files](../b/brender-dat.md): the 3D side of the same library

## Technical specification

From BRender's own source and FFmpeg. Numbers have the high byte first. The file is a series of chunks. Each starts with its number and its length, 4 bytes each. The length doesn't count these 8 bytes.

| Chunk | Meaning |
|---|---|
| 18 | the start of the file: kind of file (4 bytes, 2 = pictures) and version (4 bytes, 2) |
| 61 | header of a picture |
| 3 | the same in its older form |
| 33 | pixels |
| 34 | the picture before this chunk is the palette of the picture before that one; no contents |
| 0 | end of a picture |

**Header (61 and 3).**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | kind of pixels |
| 1 | 2 | bytes per row |
| 3 | 2 | width |
| 5 | 2 | height |
| 7 | 2 | x of the origin |
| 9 | 2 | y of the origin |
| 11 | 2 | only in chunk 61: not 0 if smaller copies follow the picture |
| | | name, ended by a zero byte |

**Pixels (33).** The number of units (4 bytes), the size of a unit in bytes (4 bytes), then the pixels, row by row without filling. With smaller copies, all sizes down to 1 × 1 follow one after the other; such a picture is square, with a side that is a power of two.

| Kind | Pixels |
|---|---|
| 0, 1, 2 | palette with 1, 2 or 4 bits |
| 3 | palette with 8 bits |
| 4 | 16 bits: red, green and blue with 5 bits each |
| 5 | 16 bits: 5, 6 and 5 bits |
| 6 | red, green, blue |
| 7 | 4 bytes: unused, red, green, blue |
| 8 | 4 bytes: opacity, red, green, blue |
| 9, 10 | YUYV and YUV |
| 11, 12 | depth with 16 or 32 bits |
| 13 | opacity with 8 bits |
| 14 | palette with 8 bits and opacity with 8 bits |

**Palette.** A palette is a picture of its own with 256 pixels of kind 7. It stands between the header and the pixels of the picture that uses it, and chunk 34 comes after it. Without a palette in the file FFmpeg uses the standard one of BRender.

A file can hold more than one picture, each closed by chunk 0.

**Text form.** The library can also write everything as text. Such a file starts with `*FILE_INFO`, and each chunk with a star, its name and its length.

## Open questions and notes

- FFmpeg reads kind 18 as grey with opacity. In BRender 1.3.2 the number 18 stands for 16 bits with 4 bits each for red, green, blue and opacity, and its list for files ends at 14.
- FFmpeg speaks of 8 zero bytes after the palette. By BRender's source this is chunk 34 with the length 0.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/BRender_PIX>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BRender_PIX), CC0
- [ffmpeg: `libavcodec/brenderpix.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/brenderpix.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 74
- [FFmpeg: `brenderpix.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/brenderpix.c)
- [BRender 1.3.2, `pmfile.c`](https://github.com/foone/BRender-v1.3.2/blob/d88d0ed41122664b9781015b517db64353e16f19/core/pixelmap/pmfile.c)
- [BRender 1.3.2, `datafile.c`](https://github.com/foone/BRender-v1.3.2/blob/d88d0ed41122664b9781015b517db64353e16f19/core/fw/datafile.c)
- [BRender 1.3.2, `datafile.h`](https://github.com/foone/BRender-v1.3.2/blob/d88d0ed41122664b9781015b517db64353e16f19/core/fw/datafile.h)
- [BRender 1.3.2, `pixelmap.h`](https://github.com/foone/BRender-v1.3.2/blob/d88d0ed41122664b9781015b517db64353e16f19/core/inc/pixelmap.h)
- [Game Extractor, `Viewer_WAD_12_PIX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_WAD_12_PIX.java)
