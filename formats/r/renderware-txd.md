---
id: renderware-txd
name: "RenderWare TXD"
also_known_as: ["Texture Dictionary"]
kinds: ["texture"]
extensions: ["txd", "txd_tex", "tdx"]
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

There is no fixed signature. RenderWare files are made of blocks, and a number in each block gives the library's version. The extension is `.txd`. Game Extractor saves single pictures as `.txd_tex`. In Tony Hawk's Pro Skater 3 the ending is `.tdx`.

## Versions and variants

| Library | Games | Source |
|---|---|---|
| 3.1 to 3.5 | Grand Theft Auto III, by system | [GTAMods wiki](https://gtamods.com/wiki/RenderWare) |
| 3.3 to 3.5 | Vice City, by system | [GTAMods wiki](https://gtamods.com/wiki/RenderWare) |
| 3.6 | San Andreas | [GTAMods wiki](https://gtamods.com/wiki/RenderWare) |

Inside, each picture has a number for its system. FFmpeg reads 8 and 9, which are Windows with Direct3D 8 and 9. 6 is the GameCube.

## What opens it

| Program | What it does |
|---|---|
| FFmpeg | decodes one picture: DXT1, DXT3, 256 colours and 32 bits. Other kinds are refused |
| Game Extractor | shows the textures of Sonic Heroes and Shrek Smash n' Crash Racing, among others |
| [Magic.TXD](https://github.com/FrannDzs/Magic.TXD) | shows and changes the textures of all systems |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RenderWare](https://gtamods.com/wiki/RenderWare), GTAMods wiki: how blocks and versions work
- [Texture archive](https://gtamods.com/wiki/Texture_archive), GTAMods wiki
- [Magic.TXD: `txdread.gc.hxx`](https://github.com/FrannDzs/Magic.TXD/blob/e035c5415b5b0e766b2472ebdfb4a51f7ba79f22/vendor/rwlib/src/txdread.gc.hxx): the GameCube textures
- [Game Extractor, `Viewer_TEX_7_TEXTEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX_7_TEXTEX.java) and [Game Extractor, `Viewer_TXD_TEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TXD_TEX.java)
- [Template for the `.tdx` files of Tony Hawk's Pro Skater 3](https://github.com/atljp/thps-modding-resources/blob/c85d6ae03c20f57b7b8e0f38a7a08360e6228286/Guitar%20Hero%20SDK/Resources/Templates/THPS3/TDXFile.bt), for the 010 Editor: reads them as RenderWare blocks

## Samples

- [dexvert samples: renderwareTexture](https://sembiance.com/fileFormatSamples/image/renderwareTexture/)

## Original software

None recorded yet.

## Related formats

- [DDS](../d/directdraw-surface.md): also keeps DXT pictures
- Later Grand Theft Auto games use other files: `.wtd`, `.xtd`, `.ctd`, `.ytd`
- [RAGE texture dictionary](../r/rage-texture-dictionary.md): textures of the later Grand Theft Auto games
- [RenderWare DFF](../r/renderware-dff.md): the models that use these textures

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

**GameCube.** The number for the system is 6, as in Shrek Smash n' Crash Racing. All numbers of the picture have the high byte first:

| Byte | Size | Meaning |
|---|---|---|
| 0 | 4 | 6 |
| 4 | 4 | filter and edges |
| 8 | 16 | not known |
| 24 | 32 | name |
| 56 | 32 | name of the picture with the opacity |
| 88 | 4 | flags of RenderWare |
| 92 | 4 | width and height |
| 96 | 1 | bits per pixel |
| 97 | 1 | number of sizes |
| 98 | 1 | kind of pixels: 5 RGB5A3, 8 with 16 colours, 9 with 256 colours, 14 CMPR and others |
| 99 | 1 | kind of palette: 1 RGB565, 2 RGB5A3 |
| 100 | 4 | with opacity or not |
| 104 | | palette, if there is one, then the length of the pixels and the pixels |

The pixels lie in small tiles, as in [Nintendo's own textures](../n/nintendo-wii-tpl.md). Versions of RenderWare up to 3.3.0.2 have another header.

## Open questions and notes

- For Sonic Heroes, Game Extractor reads the palette of a picture with 8 bits as blue, green, red, opacity; FFmpeg has red first.
- Game Extractor takes the kind of a GameCube picture from the flags at 88 and not from the byte at 98.

## Sources

- Date: <https://en.wikipedia.org/wiki/RenderWare>
- [ffmpeg: `libavcodec/txd.c` line 73](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/txd.c#L73)
- [dexvert: `src/format/image/renderwareTexture.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/renderwareTexture.js)
- <https://gtamods.com/wiki/RenderWare>
- <https://gtamods.com/wiki/Texture_archive>
- [Magic.TXD: `txdread.gc.hxx`](https://github.com/FrannDzs/Magic.TXD/blob/e035c5415b5b0e766b2472ebdfb4a51f7ba79f22/vendor/rwlib/src/txdread.gc.hxx)
- [Game Extractor, `Viewer_TEX_7_TEXTEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX_7_TEXTEX.java)
- [Game Extractor, `Viewer_TXD_TEX.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TXD_TEX.java)
- [Template for `.tdx`](https://github.com/atljp/thps-modding-resources/blob/c85d6ae03c20f57b7b8e0f38a7a08360e6228286/Guitar%20Hero%20SDK/Resources/Templates/THPS3/TDXFile.bt)
