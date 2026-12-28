---
id: nec-pc-98-z-s-staff-kid98
name: "NEC PC-98 Z's Staff Kid98 (ZIM)"
also_known_as: ["ZIM"]
kinds: ["raster"]
extensions: ["zim"]
mime_types: []
platforms: ["NEC PC-98"]
developers: []
first_released: "~1987"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["zim"]
opened_by: "open tool"
status: researched
needs: ["samples", "date"]
---

# NEC PC-98 Z's Staff Kid98 (ZIM)

Pictures from Z's Staff Kid98, a paint program for NEC's PC-98 computers. They have 16 colours and are packed.

## How to recognise it

Begins with the text `FORMAT-A`. The extension is `.zim`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes packed pictures of 16 colours |
| [HTML5 ZIM viewer](https://emk.name/2016/01/zim.html) (web page, in Japanese) | shows packed and unpacked pictures of 16 colours |
| [PictureFan](https://iooiau.net/picturefan/help/formats.html) (Windows, in Japanese) | reads packed and unpacked pictures of 4, 8, 15 and 24 bits; doesn't write them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RECOIL, `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9807): its decoder
- [HTML5 ZIM viewer](https://emk.name/2016/01/zim.html), in Japanese: a second reader, whose source is in the page
- [PictureFan's list of formats](https://iooiau.net/picturefan/help/formats.html), in Japanese: the depths and packings it reads

No written description of the layout was found.

## Samples

- [dexvert samples: zim](https://sembiance.com/fileFormatSamples/image/zim/)

## Original software

- KiD98 3.0 is in the [Neo Kobe set for the PC-98](https://archive.org/details/NeoKobe-NecPc-98012017-11-17) at the Internet Archive in three copies: [the first](https://archive.org/download/NeoKobe-NecPc-98012017-11-17/Utility.zip/%5BUtility%5D%2FKiD98%20Ver.%203.0%2FKiD98%20Ver.%203.0%20%5BFD%5D.zip) (1,179,316 bytes), [set 1](https://archive.org/download/NeoKobe-NecPc-98012017-11-17/Utility.zip/%5BUtility%5D%2FKiD98%20Ver.%203.0%2FKiD98%20Ver.%203.0%20%5BFD%5D%20%5BSet%201%5D.zip) (1,086,773 bytes) and [set 2](https://archive.org/download/NeoKobe-NecPc-98012017-11-17/Utility.zip/%5BUtility%5D%2FKiD98%20Ver.%203.0%2FKiD98%20Ver.%203.0%20%5BFD%5D%20%5BSet%202%5D.zip) (1,198,042 bytes). None was opened for this page
- [PC-98 Software and Games Compilation](https://archive.org/details/pc-98_compilation), at the Internet Archive, names a file `Zs Staff Kid98.rar` in its list. It was not opened

## Related formats

- [NEC PC-98 screen planes](../p/pc-98-plane-files.md): Z's Staff Kid also wrote each colour plane to a file of its own, with the endings `.B1`, `.R1`, `.G1` and `.E1`.
- Two more kinds of unpacked pictures of the same computers have no page of their own, because only outlines are known. `.BLK` files, screen saves of Alice Soft's games among other things, are copies of the screen memory: 640 x 400 pixels, 4 bits each. `.FRM` files, from the paint program Esquisse among others, have the same size and take their colours from a `.PAL` file next to them. The order of the planes is not given for either.
- [Z's STAFF ST4](../z/z-s-staff-st4.md): another picture format of the Z's STAFF programs

## Technical specification

From the source of RECOIL and of the HTML5 ZIM viewer, which agree. This is the kind with 16 colours. All numbers have 2 bytes, low byte first.

The file starts with 506 bytes that begin with `FORMAT-A`; what else is in them isn't known. The number at offset 506 says how many 2-byte words follow it before the picture. The picture's own header is at 512 + 2 × that number.

| Offset | Size | Field |
|---:|---:|---|
| 0 | 2 | left edge |
| 2 | 2 | top edge |
| 4 | 2 | right edge; the width is right − left + 1 |
| 6 | 2 | bottom edge; the height is bottom − top + 1 |
| 8 | 12 | not used by the readers |
| 20 | 2 | 1 if the blocks are packed, 0 if not |
| 22 | 2 | not 0 if a palette follows |
| 24 | 64 | palette, if there is one: 16 colours of 4 bytes, in the order blue, red, green and one byte not used |

RECOIL reads only files whose left and top edges are 0 and whose blocks are packed.

Without a palette the readers use the computer's standard colours: bit 0 of the number is blue, bit 1 red and bit 2 green, all at full strength. Bit 3 changes nothing, except that colour 8 is white.

After the palette comes a number of 2-byte words to skip, then those words, then the blocks. A block is a run of pixels:

| Offset | Size | Field |
|---:|---:|---|
| 0 | 2 | number of pixels; 0 ends the picture |
| 2 | 2 | x of the first pixel, counted like the left edge |
| 4 | 2 | y of the first pixel, counted like the top edge |
| 6 | 2 | packed blocks only: length of the rest of the block, counted from offset 8 |
| 8 | 2 | packed blocks only: number of bytes after unpacking, at most 512 in RECOIL, and a multiple of 4 |
| 10 | | packed data |

The pixels go straight on from x, y, over the ends of rows. Parts without a block have colour 0.

The packed data begin with one byte. Its 8 bits, highest first, say which of 8 further bytes are stored; the others are 0. The bits of those 8 say the same for 64 bytes, and the bits of those for the unpacked bytes. Then every byte is combined by exclusive or with the one before it as already worked out, from the second on, and after that once more with the byte two places before, from the third on.

The result is four planes one after the other, each a quarter of the bytes. The first is for the highest bit of the colour number, the last for the lowest. The leftmost pixel is in the highest bit of a byte. In an unpacked block the four planes stand right after y, each with one bit for every pixel, filled up to whole bytes.

## Open questions and notes

- The 8, 15 and 24-bit kinds that PictureFan reads aren't described by the sources used here.
- Unpacked blocks are read only by the viewer. Its code doesn't round the size of a plane to a whole number, so the description above gives what it seems to mean.

## Sources

- Date: no source
- [Neo Kobe set for the PC-98](https://archive.org/details/NeoKobe-NecPc-98012017-11-17): list of the files in `Utility.zip`
- [recoil: `recoil.fu` line 9807](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9807)
- [BIN2IMG](https://www.vector.co.jp/soft/dos/art/se007627.html): `.B1`, `.R1`, `.G1` and `.E1`
- [Picture Fan's list of formats](https://iooiau.net/picturefan/help/formats.html): `.BLK` and `.FRM`
- [HTML5 ZIM viewer](https://emk.name/2016/01/zim.html)
