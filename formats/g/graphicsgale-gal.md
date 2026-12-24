---
id: graphicsgale-gal
name: "GraphicsGale GAL"
also_known_as: ["GAL/X200", "Gale image", "LiveMaker GAL"]
kinds: ["raster", "animation"]
extensions: ["gal"]
mime_types: []
platforms: ["Windows"]
developers: ["Humanbalance"]
first_released: "~2001"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# GraphicsGale GAL

GAL is the format of GraphicsGale, a Windows program for drawing and animating pixel art. It keeps the layers and frames. LiveMaker, a tool for making visual novels by the same maker, uses it for its pictures too, so many of the readers come from there.

## How to recognise it

The file starts with `Gale` and then:

- three digits, `100` to `107`: the binary kind
- `X200`: the kind with an XML text

## Versions and variants

| Start | What is different |
|---|---|
| `Gale100` to `Gale102` | short header; the transparent colour of the picture came with 102 |
| `Gale103`, `Gale104` | header with its length, kinds of compression, blocks; from 104 on two lists of rectangles after each frame |
| `Gale105`, `Gale106` | one more header byte in 105, two more in 106 |
| `Gale107` | each layer has a lock byte |
| `GaleX200` | the header is packed XML |

## What opens it

| Program | What it does |
|---|---|
| GraphicsGale | writes the format |
| [OpenGaleFile](https://github.com/skarik/opengalefile/blob/b20a54448dc8272f20c1f7857836a838ba69e127/src/galefile2.cpp) | library that reads `GaleX200` |
| [hxPixel](https://github.com/heriet/hxPixel/blob/d74cfcae616897be6bbba08674f5cac2e0ec8cdf/hxpixel/images/gal/GalDecoder.hx) | Haxe library; reads `Gale106` with up to 8 bits per pixel, and `GaleX200` |
| [voidsprite](https://github.com/counter185/voidsprite) | pixel editor; reads and writes `GaleX200` |
| [GARbro](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/LiveMaker/ImageGAL.cs) | shows the first layer of the first frame of both kinds; also the shuffled files if it has the key |
| [pylivemaker](https://github.com/pmrowla/pylivemaker/blob/23a89395d2d30533bcf9bac79b2c2135b31d69d1/src/livemaker/GalImagePlugin.py) | plug-in for the Python library Pillow; reads the binary kind and `GaleX200` |
| [livemaker_player](https://github.com/Tabing010102/livemaker_player/blob/db1b2908c8bd22a1e8a41af9f4c6fb94d2a42c93/src/LiveMaker.Core/Formats/Gal/GalDecoder.cs) | plays LiveMaker games; reads both kinds. Its README says that it is developed with AI assistance |
| a DLL by the makers | reads the format; 32-bit Windows only |

This comes from the tools' own source, documentation or format list. No files have been opened to test it.

## Documentation

- [livemaker_player, `gal.md`](https://github.com/Tabing010102/livemaker_player/blob/db1b2908c8bd22a1e8a41af9f4c6fb94d2a42c93/docs/archive/docs/formats/gal.md): a full written description of the binary kind and the XML kind, in Chinese; says it was checked against LiveMaker's own code
- [GARbro, `ImageGAL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/LiveMaker/ImageGAL.cs) and [`ImageGALX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/LiveMaker/ImageGALX.cs): both kinds, blocks and shuffling
- [pylivemaker, `GalImagePlugin.py`](https://github.com/pmrowla/pylivemaker/blob/23a89395d2d30533bcf9bac79b2c2135b31d69d1/src/livemaker/GalImagePlugin.py): both kinds
- [OpenGaleFile, `galefile2.cpp`](https://github.com/skarik/opengalefile/blob/b20a54448dc8272f20c1f7857836a838ba69e127/src/galefile2.cpp): `GaleX200`, with the names of the disposal values
- [hxPixel, `GalDecoder.hx`](https://github.com/heriet/hxPixel/blob/d74cfcae616897be6bbba08674f5cac2e0ec8cdf/hxpixel/images/gal/GalDecoder.hx): both kinds

## Samples

- [Test files of hxPixel](https://github.com/heriet/hxPixel/tree/d74cfcae616897be6bbba08674f5cac2e0ec8cdf/samples/assets/gal): three with `Gale106` and five with `GaleX200`

## Original software

- [GraphicsGale](https://graphicsgale.com/us/), Windows; free since 2017; writes the format

## Related formats

None recorded yet.

## Technical specification

Numbers have the low byte first. A string is its length (4 bytes) and then the text, in the Japanese code page 932.

### Binary kind, from 103 on

The start is `Gale` and three digits (7 bytes), then the length of the header (4 bytes), then the header:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | version |
| 0x04 | 4 | width |
| 0x08 | 4 | height |
| 0x0C | 4 | bits per pixel |
| 0x10 | 4 | number of frames |
| 0x14 | 1 | all frames share the colours |
| 0x15 | 1 | shuffled |
| 0x16 | 1 | compression: 0 zlib, 1 none, 2 JPEG |
| 0x17 | 1 | reserved |
| 0x18 | 4 | background colour |
| 0x1C | 4 | width of a block |
| 0x20 | 4 | height of a block |
| 0x24 | 1 | don't fill the background (from 105) |
| 0x25 | 2 | level of compression and one more byte (106) |

### Binary kind, 100 to 102

After the 7 bytes come the number of frames (4 bytes), the byte for shared colours and, in 102, the background colour (4 bytes). This is from livemaker_player.

### Frames and layers

Each frame:

| Field | Size |
|---|---|
| name | string |
| transparent colour, -1 = none | 4 |
| delay in ms | 4 |
| disposal: 0 not given, 1 leave it, 2 background colour, 3 back to the picture before | 1 |
| reserved | 4 |
| number of layers | 4 |
| width, height, bits per pixel | 4 each |
| colours, if there are 8 bits per pixel or fewer: blue, green, red, unused | 4 each |
| the layers | |
| from 104 on, two lists of rectangles: a number, then left, top, right, bottom | 4 each |

Each layer:

| Field | Size |
|---|---|
| left, top | 4 each |
| visible | 1 |
| transparent colour, -1 = none | 4 |
| opacity, 0 to 255 | 4 |
| alpha channel in use (from 101) | 1 |
| name | string |
| locked (107) | 1 |
| length of the pixels, then the pixels | 4 + |
| length of the alpha channel or 0, then the alpha channel | 4 + |

### `GaleX200`

At offset 8 stands the length of a block (4 bytes) and from offset 12 the block itself, packed with zlib. It is an XML text. Its element `Frames` has the attributes `Width`, `Height`, `Bpp`, `Version`, `Count`, `Randomized`, `CompType`, `BGColor`, `BlockWidth` and `BlockHeight`. It holds elements `Frame`, these an element `Layers` with an element `RGB` (the colours as hex digits) and elements `Layer` (`Left`, `Top`, `Visible`, `TransColor`, `Alpha`, `AlphaOn`). The names mean the same as in the binary kind. Some files have the attribute `Count` twice in one element, which strict XML readers refuse.

After the block come the pixels of every layer in order, each with its length in front (4 bytes), and after them the alpha channel in the same way if `AlphaOn` is set.

### Pixels

The top row comes first. A row has (width × bits per pixel + 7) / 8 bytes; from 8 bits per pixel on it is filled up to a multiple of 4. The alpha channel has one byte per pixel and is also filled up to 4.

- 1, 4 and 8 bits: numbers of colours, the left pixel in the high bits
- 15 and 16 bits: 2 bytes per pixel, see the notes
- 24 bits: blue, green, red
- 32 bits: blue, green, red and one more byte

With compression 0 the pixels are packed with zlib. With compression 2 the colours are a JPEG file and the alpha channel is packed with zlib.

### Blocks

If the width and height of a block aren't 0, the (unpacked) data start with a table with two numbers (4 bytes each) for every block, row by row:

| First number | Meaning |
|---|---|
| -1 | the pixels of this block follow in the data |
| -2 | copy the block of this layer whose number is the second number |
| 0 or more | copy the same place from this frame; the second number is its layer |

After the table come the pixels of all blocks marked -1, each block row by row. Blocks at the right and bottom edge are cut off. JPEG data have no blocks.

### Shuffled files

A paid version of LiveMaker can shuffle pictures. The entries of the block table, or the rows if there are no blocks, then stand in an order that comes from a number generator. Its start value is a key that belongs to the game: 4 characters, the first in the lowest byte of a 32-bit number. The generator starts from 0; for each number it takes the last one times 5 plus the key, and keeps 32 bits. There is a list of all places, 0, 1, 2 and so on. For each stored entry or row the next number, divided by the count of places left in the list, leaves a rest. This rest says which place of the list (from 0) the entry belongs to, and that place is taken out of the list. GARbro reads such files with the key; pylivemaker and livemaker_player don't.

## Open questions and notes

- **Order of the colours in `GaleX200`:** pylivemaker, livemaker_player and voidsprite read the hex digits as blue, green, red; GARbro as red, green, blue.
- **16 bits:** GARbro reads 5 bits blue, 6 green and 5 red; pylivemaker and livemaker_player read 5 bits for each colour.
- **4 bits with alpha:** GARbro takes the low half of a byte as the left pixel there; the other readers, and GARbro itself without alpha, take the high half.
- **Versions 100 to 102:** livemaker_player says that the pixels are plain if their length is that of a full picture and packed with zlib if not. GARbro always takes them as plain, and pylivemaker reads the header differently.
- **gzip or zlib:** OpenGaleFile's README says gzip, but its code uses zlib, as the other readers do.

## Sources

- Date: no source
- [OpenGaleFile](https://github.com/skarik/opengalefile)
- [GraphicsGale](https://graphicsgale.com/us/)
- [LiveMaker guide](https://github.com/TheVNConnoisseur/LiveMaker_Guide): says that Humanbalance made both programs
- [livemaker_player, `gal.md`](https://github.com/Tabing010102/livemaker_player/blob/db1b2908c8bd22a1e8a41af9f4c6fb94d2a42c93/docs/archive/docs/formats/gal.md)
- [GARbro, `ImageGAL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/LiveMaker/ImageGAL.cs), [`ImageGALX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/LiveMaker/ImageGALX.cs)
- [pylivemaker, `GalImagePlugin.py`](https://github.com/pmrowla/pylivemaker/blob/23a89395d2d30533bcf9bac79b2c2135b31d69d1/src/livemaker/GalImagePlugin.py)
- [hxPixel, `GalDecoder.hx`](https://github.com/heriet/hxPixel/blob/d74cfcae616897be6bbba08674f5cac2e0ec8cdf/hxpixel/images/gal/GalDecoder.hx)
