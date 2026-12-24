---
id: renderware-txd
name: "RenderWare TXD"
also_known_as: ["Texture Dictionary"]
kinds: ["texture"]
extensions: ["txd", "txd_tex"]
mime_types: []
platforms: []
developers: ["Criterion"]
first_released: "~2001"
date_basis: "estimate, with a sourced limit of >=1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["renderwareTexture"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# RenderWare TXD

Several pictures for walls and objects in one file, for games made with RenderWare, a set of tools by Criterion. Grand Theft Auto III, Vice City and San Andreas are the best known.

## How to recognise it

There is no fixed signature. RenderWare files are made of blocks, and a number in each block gives the library's version. The extension is `.txd`. Game Extractor saves single pictures as `.txd_tex`.

## Versions and variants

| Library | Games | Source |
|---|---|---|
| 3.1 to 3.5 | Grand Theft Auto III, by system | [GTAMods wiki](https://gtamods.com/wiki/RenderWare) |
| 3.3 to 3.5 | Vice City, by system | [GTAMods wiki](https://gtamods.com/wiki/RenderWare) |
| 3.6 | San Andreas | [GTAMods wiki](https://gtamods.com/wiki/RenderWare) |

Inside, each picture has a version for its system. FFmpeg reads 8 and 9.

## What opens it

| Program | What it does |
|---|---|
| FFmpeg | decodes one picture: DXT1, DXT3, 256 colours and 32 bits. Other kinds are refused |
| Game Extractor | used by dexvert to convert |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RenderWare](https://gtamods.com/wiki/RenderWare), GTAMods wiki: how blocks and versions work
- [Texture archive](https://gtamods.com/wiki/Texture_archive), GTAMods wiki

## Samples

- [dexvert samples: renderwareTexture](https://sembiance.com/fileFormatSamples/image/renderwareTexture/)

## Original software

None recorded yet.

## Related formats

- [DDS](../d/directdraw-surface.md): also keeps DXT pictures
- Later Grand Theft Auto games use other files: `.wtd`, `.xtd`, `.ctd`, `.ytd`
- [RAGE texture dictionary](../r/rage-texture-dictionary.md): textures of the later Grand Theft Auto games

## Technical specification

From FFmpeg's source, for one picture of version 8 or 9. Numbers are little-endian.

| Byte | Size | Meaning |
|---|---|---|
| 0 | 4 | version, 8 or 9 |
| 4 | 72 | not read by FFmpeg |
| 76 | 4 | Direct3D's number for the kind of pixel |
| 80 | 4 | width and height |
| 84 | 1 | bits per pixel: 8, 16 or 32 |
| 87 | 1 | flags |

With 8 bits, 256 colours of 4 bytes follow: red, green, blue, alpha. Then come 4 bytes and the pixels. With 32 bits, FFmpeg takes the pixels straight after byte 88, without the 4 bytes, and as red, green, blue, alpha. The numbers 21 and 22 that it accepts stand for blue first in Direct3D, so this looks like a slip. For DXT pictures the number of bits is 16.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/RenderWare>
- [ffmpeg: `libavcodec/txd.c` line 73](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/txd.c#L73)
- [dexvert: `src/format/image/renderwareTexture.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/renderwareTexture.js)
- <https://gtamods.com/wiki/RenderWare>
- <https://gtamods.com/wiki/Texture_archive>
