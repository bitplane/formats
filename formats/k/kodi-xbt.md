---
id: kodi-xbt
name: "Kodi texture bundle (XBT)"
also_known_as: ["XBMC texture bundle", "XBTF"]
kinds: ["texture", "document, catalogue or container"]
extensions: ["xbt"]
mime_types: []
platforms: ["Kodi"]
developers: ["XBMC project"]
first_released: "<=2010"
date_basis: "sourced limit: the code is in the 10.0 release of December 2010"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Kodi texture bundle (XBT)

All the pictures of a skin for the media centre Kodi, formerly XBMC, packed into one file. The skin's designer draws loose PNG, JPEG and GIF files. The program TexturePacker turns them into `Textures.xbt`, which Kodi can load without decoding each picture.

## How to recognise it

The file starts with the four letters `XBTF` and one character for the version, `2` or `3`.

In a skin the file is `media/Textures.xbt`. Other themes of the same skin are further `.xbt` files in the same folder.

## Versions and variants

- Version `2`, in XBMC 10.0 (2010) and up to Kodi 21. Pictures are mostly DXT or 32-bit colour.
- Version `3`, written since September 2024 by the packer for Kodi 22. The header and the lists are laid out as before. The number for the pixel format has a new meaning, and pictures with one or two channels are possible.

The reader of 2010 takes version `2` only. The current one takes `2` and everything above it.

## What opens it

| Program | What it does |
|---|---|
| Kodi | reads the file as part of a skin |
| TexturePacker, in the Kodi source | writes the file, and lists the contents of what it writes |
| xbtfextractor by Lars Hall | unpacks a version 2 file into pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [XBTF.h in Kodi](https://github.com/xbmc/xbmc/blob/d7168b145a6eb6df43a3f97957c701b57e36ebaf/xbmc/guilib/XBTF.h) and [XBTFReader.cpp](https://github.com/xbmc/xbmc/blob/d7168b145a6eb6df43a3f97957c701b57e36ebaf/xbmc/guilib/XBTFReader.cpp), with the pixel formats in [TextureFormats.h](https://github.com/xbmc/xbmc/blob/d7168b145a6eb6df43a3f97957c701b57e36ebaf/xbmc/guilib/TextureFormats.h)
- [TexturePacker.cpp](https://github.com/xbmc/xbmc/blob/d7168b145a6eb6df43a3f97957c701b57e36ebaf/tools/depends/native/TexturePacker/src/TexturePacker.cpp) and [XBTFWriter.cpp](https://github.com/xbmc/xbmc/blob/d7168b145a6eb6df43a3f97957c701b57e36ebaf/tools/depends/native/TexturePacker/src/XBTFWriter.cpp), which write the file
- [xbtf.cpp in xbtfextractor](https://github.com/larshall/xbtfextractor/blob/beacb17fe630bfab76e0b63b6f1bf2a197b74ecf/xbtf.cpp), a reader by another author

## Samples

None recorded yet.

## Original software

Kodi, a free media centre program, formerly called XBMC. TexturePacker is part of its source.

## Related formats

- [PNG](../p/png.md), the usual form of the pictures before packing

## Technical specification

All numbers are stored low byte first.

### Header

| Bytes | Meaning |
|---|---|
| 4 | `XBTF` |
| 1 | version, the character `2` or `3` |
| 4 | number of files |

For each file there is a record:

| Bytes | Meaning |
|---|---|
| 256 | path inside the skin's picture folder, filled up with zeros; written in lower case with `/` |
| 4 | how often an animation repeats |
| 4 | number of frames |

It is followed by 40 bytes for every frame:

| Bytes | Meaning |
|---|---|
| 4 | width |
| 4 | height |
| 4 | pixel format |
| 8 | packed size |
| 8 | unpacked size |
| 4 | time to show the frame, in milliseconds |
| 8 | position of the data, counted from the start of the file |

The picture data follow the last record. Kodi checks that the header it has read is as long as the numbers say.

### Picture data

If the packed and the unpacked size differ, the data are packed with LZO1X. If they are the same, the data are stored as they are. Two files with the same picture can point to the same data.

### Pixel formats of version 2

| Value | Pixels |
|---|---|
| 1 | DXT1 |
| 2 | DXT3 |
| 4 | DXT5 |
| 8 | DXT5 holding brightness and colour differences (YCoCg) |
| 0x10 | 32 bits, bytes in the order blue, green, red, alpha |
| 0x20 | 8 bits of alpha |
| 0x40 | 32 bits, red, green, blue, alpha |
| 0x80 | 24 bits, red, green, blue |

The bit 0x10000 says that the picture has no transparent places.

The packer of 2010 tried DXT1 first, then DXT3 or DXT5. It kept 32-bit colour if the mean error was too large. On ARM systems it always wrote 32-bit colour.

### Pixel formats of version 3

The number is divided into fields:

| Bits | Meaning |
|---|---|
| 0–15 | the format itself, see below |
| 16–19 | alpha: 0 as it is, 1 opaque, 2 already multiplied with the colour |
| 20–23 | how the stored channels are spread over red, green, blue and alpha |
| 24–27 | colour space: 0 Rec. 709, 1 Rec. 2020 |
| 28–31 | brightness curve: 0 sRGB, 1 Rec. 709, 2 HLG, 3 linear, 4 squared, 5 PQ |

Plain formats are 0x1000 (one channel of 8 bits), 0x1100 (two channels), 0x1200 (5, 6 and 5 bits), 0x1300 (5, 5, 5 and 1 bits), 0x1400 (4 bits each), 0x1500 (24 bits), 0x1600 (red, green, blue, alpha) and 0x1700 (blue, green, red, alpha). Further groups stand for floating-point numbers, YUYV, the BC, ETC and ASTC blocks.

The packer only writes 0x1000, 0x1100 and 0x1700. An opaque grey picture becomes one channel. A white picture with transparency becomes one channel that is used as alpha. A picture in which red, green, blue and alpha are equal in every pixel becomes one channel that is used for all four. A grey picture with transparency becomes two channels.

## Open questions and notes

- The DXT forms of version 2 are still in the list of formats. The current Kodi code that was read passes only the new formats and 32-bit colour on to the graphics card. Whether old DXT bundles still show was not tried.
- YCoCg exists in the list, but the code for it in the packer of 2010 is switched off.
- The [packer of XBMC 10.0](https://github.com/xbmc/xbmc/blob/6681c4cdfcc30ab9eacf7a8517d753bcdddcb871/tools/TexturePacker/XBMCTex.cpp) also takes files ending in `.tbn`, along with PNG, BMP, TGA, GIF and JPEG. In XBMC these were thumbnails: ordinary picture files under another ending.

## Sources

- [Kodi: XBTF.cpp](https://github.com/xbmc/xbmc/blob/d7168b145a6eb6df43a3f97957c701b57e36ebaf/xbmc/guilib/XBTF.cpp)
- [Kodi: TextureBundleXBT.cpp](https://github.com/xbmc/xbmc/blob/d7168b145a6eb6df43a3f97957c701b57e36ebaf/xbmc/guilib/TextureBundleXBT.cpp)
- [Kodi: GifHelper.cpp, where the frame time is turned into milliseconds](https://github.com/xbmc/xbmc/blob/d7168b145a6eb6df43a3f97957c701b57e36ebaf/tools/depends/native/TexturePacker/src/decoder/GifHelper.cpp)
- [XBMC 10.0: XBTF.h](https://github.com/xbmc/xbmc/blob/6681c4cdfcc30ab9eacf7a8517d753bcdddcb871/guilib/XBTF.h), [XBTFReader.cpp](https://github.com/xbmc/xbmc/blob/6681c4cdfcc30ab9eacf7a8517d753bcdddcb871/guilib/XBTFReader.cpp) and [XBMCTex.cpp](https://github.com/xbmc/xbmc/blob/6681c4cdfcc30ab9eacf7a8517d753bcdddcb871/tools/TexturePacker/XBMCTex.cpp)
- [xbtfextractor: xbtf.h](https://github.com/larshall/xbtfextractor/blob/beacb17fe630bfab76e0b63b6f1bf2a197b74ecf/xbtf.h) and [README](https://github.com/larshall/xbtfextractor/blob/beacb17fe630bfab76e0b63b6f1bf2a197b74ecf/README)
- Date: <https://github.com/xbmc/xbmc/blob/6681c4cdfcc30ab9eacf7a8517d753bcdddcb871/guilib/XBTF.h>
- [XBTF.h in Kodi](https://github.com/xbmc/xbmc/blob/d7168b145a6eb6df43a3f97957c701b57e36ebaf/xbmc/guilib/XBTF.h)
- [XBTFReader.cpp](https://github.com/xbmc/xbmc/blob/d7168b145a6eb6df43a3f97957c701b57e36ebaf/xbmc/guilib/XBTFReader.cpp)
- [TextureFormats.h](https://github.com/xbmc/xbmc/blob/d7168b145a6eb6df43a3f97957c701b57e36ebaf/xbmc/guilib/TextureFormats.h)
- [TexturePacker.cpp](https://github.com/xbmc/xbmc/blob/d7168b145a6eb6df43a3f97957c701b57e36ebaf/tools/depends/native/TexturePacker/src/TexturePacker.cpp)
- [XBTFWriter.cpp](https://github.com/xbmc/xbmc/blob/d7168b145a6eb6df43a3f97957c701b57e36ebaf/tools/depends/native/TexturePacker/src/XBTFWriter.cpp)
- [xbtf.cpp in xbtfextractor](https://github.com/larshall/xbtfextractor/blob/beacb17fe630bfab76e0b63b6f1bf2a197b74ecf/xbtf.cpp)
