---
id: cri-xtx
name: "CRI XTX texture"
also_known_as: ["XTX", "SPC"]
kinds: ["raster", "texture"]
extensions: ["xtx", "spc"]
mime_types: []
platforms: ["Xbox 360"]
developers: ["CRI Middleware"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# CRI XTX texture

A texture of visual novels for the Xbox 360, which GARbro and arc_unpacker give to the Japanese company CRI Middleware. The pixels are in the order that the console's graphics chip uses. Packed files have the ending `.spc`.

The Switch texture with the ending `.xtx` is another format.

## How to recognise it

`xtx` and a zero byte, at 0 or at the place that the first u32 (low byte first) gives. A packed file starts with its unpacked size and has the text only after unpacking.

## Versions and variants

| Value at 4 | Pixels |
|---|---|
| 0 | 32 bits: alpha, R, G, B |
| 1 | 16 bits: 5 for red, 6 for green, 5 for blue |
| 2 | DXT5, as in [DirectDraw Surface](../d/directdraw-surface.md) |

`.spc` files are packed with LZSS. In some fonts, kind 1 holds four pixels of 4 bits, all grey, in every 16 bits.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows kinds 0 and 2, packed or not; it stops at kind 1 |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | converts all three kinds |
| [GalgameReverse](https://github.com/YuriSizuku/GalgameReverse), `xtx_font.py` | takes the letters out of a font and puts new ones in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageXTX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cri/ImageXTX.cs) and [`ImageSPC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cri/ImageSPC.cs)
- [arc_unpacker, `xtx_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/cri/xtx_image_decoder.cc)
- [GalgameReverse, `xtx_font.py`](https://github.com/YuriSizuku/GalgameReverse/blob/f464b803ae344b7e09a429786977e0ff10a19be2/project/criware/src/xtx_font.py): the grey font

## Samples

None recorded yet.

## Original software

- [Chaos;Head Noah](https://archive.org/details/chaos-head-noah_202206), 5pb., February 2009, for the Xbox 360, Japanese edition. Whether it uses this texture was not checked

In December 2026 archive.org was also searched for the maker's own programs. Only development kits that are not public came up.

## Related formats

- [LBG picture (PlayStation 2)](../p/playstation-2-lbg.md): shares the ending `.spc`
- [DirectDraw Surface](../d/directdraw-surface.md): for the DXT5 blocks

## Technical specification

**Packing.** An `.spc` file is a u32 with the unpacked size, low byte first, and then LZSS data. LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

**Header.** The numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `xtx`, 0 |
| 4 | 1 | kind of pixel |
| 5 | 3 | not read |
| 8 | 4 | width as stored |
| 12 | 4 | height as stored |
| 16 | 4 | width of the picture |
| 20 | 4 | height of the picture |
| 24 | 4 | x offset |
| 28 | 4 | y offset |
| 32 | | the pixels |

If the text `xtx` is not at the start, the first u32 (low byte first, less than 4,096) is its place.

**Order.** The pixels cover the stored width and height; what lies outside the picture's own size is dropped. They are not in rows: the texture is cut into blocks of 32 x 32 pixels, and inside a block the bits of the column and row are mixed, with a further change that depends on the row of blocks. The rule depends on the size *n* of a pixel in bytes: 4 in kind 0, 2 in kind 1. In kind 2 it is used on DXT5 blocks of 4 x 4 pixels instead of pixels, with *n* = 16 and the width counted in blocks. For the pixel with the number *i* in the file, counted from 0, and the stored width *w*, the place is (whole numbers, `/` rounds down, `%` is the rest):

```
s = 1, 2 or 4 for n = 2, 4 or 16
W = (w + 31) / 32
o = i << s
t = (o & 0x3F) + ((o >> 2) & 0x1C0) + ((o >> 3) & 0x1FFFFE00)
b = t >> (s + 7)

x = (((8*n - 1) & ((t >> 1) ^ ((t ^ (t >> 1)) & 15))) >> s)
    + 8 * ((((o >> 6) + ((t >> (s + 5)) & 2)) & 3) + 4 * (b % W))
y = ((t >> 4) & 1)
    + ((((t & (64*n - 32)) + ((o & 15) << 1)) >> (s + 3)) & ~1)
    + 8 * (((o >> 10) & 2) + ((t >> (s + 6)) & 1) + 4 * (b / W))
```

**Pixels.** In kinds 1 and 2 the two bytes of every 16 bits are exchanged from what a PC uses.

## Open questions and notes

- The formulas are the same in GARbro, arc_unpacker and GalgameReverse; the last says that it follows a discussion at arc_unpacker. They are therefore one source, not three.

## Sources

- Date: no source
- [GARbro, `ImageXTX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cri/ImageXTX.cs)
- [`ImageSPC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cri/ImageSPC.cs)
- [arc_unpacker, `xtx_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/cri/xtx_image_decoder.cc)
- [GalgameReverse, `xtx_font.py`](https://github.com/YuriSizuku/GalgameReverse/blob/f464b803ae344b7e09a429786977e0ff10a19be2/project/criware/src/xtx_font.py)
