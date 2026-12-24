---
id: godot
name: "GoDot"
also_known_as: []
kinds: ["raster"]
extensions: ["4bt", "clp"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "GoDot"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["goDot4bt", "goDotClip"]
opened_by: "open tool"
status: researched
needs: []
---

# GoDot

GoDot is a picture editor for the Commodore 64. Its own "4Bit" format holds any of the 16 colours for every pixel, which the computer itself cannot show on its screen.

## How to recognise it

| Signature | Extension | Kind | Source |
|---|---|---|---|
| `GOD0` | `.4bt` | full picture | TrID, RECOIL |
| `GOD1` | `.clp` | cut-out of any size | RECOIL |
| `GOD3` | name begins `ptr.` | mouse pointer | [the makers' list](https://godot64.de/german/4bitformate.htm) |
| `GOD7` | name begins `sps.` | set of sprites | [the makers' list](https://godot64.de/german/4bitformate.htm) |

The files with these signatures end with the byte `AD`.

Names other tools give it: `GoDot 4-bit graphics bitmap`, `GoDot :god:`, `GoDot Clip`, `GoDot clip :god:`.

## Versions and variants

See the table above. RECOIL also reads plain files of 32,002 bytes without a signature.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: full pictures and cut-outs, plain and packed; read only |
| view64 | decodes the picture |
| XnView | named in its format list, depth unknown |
| Konvertor, Tom's Editor | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GoDots 4Bit-Grafikformat](https://www.godot64.de/german/4bit.htm) (German): how the pixels are ordered and packed
- [GoDots Dateiformate](https://godot64.de/german/4bitformate.htm) (German): tables of all the program's files, with the cut-out, the pointer and the sprite set
- [GoDot's 4Bit Graphics Format](https://web.archive.org/web/20160312002720/http://godot64.de/english/4bit.htm) (2016 archive)
- [GoDot web site](http://www.godot64.de/german/english.htm)

## Samples

- <http://www.godot64.de/download/4bits/>
- <http://whatis.rest7.com/how-to-open-4BT-file>
- [dexvert samples: goDot4bt](https://sembiance.com/fileFormatSamples/image/goDot4bt/)
- [dexvert samples: goDotClip](https://sembiance.com/fileFormatSamples/image/goDotClip/)

## Original software

- [GoDot](http://www.godot64.de/german/english.htm), Commodore 64

## Related formats

None recorded yet.

## Technical specification

From the makers' pages and RECOIL's source.

**Full picture (`GOD0`):** the signature, the packed pixels, and a last byte `AD`. There is no load address. Unpacked, the picture is 32,000 bytes: 320 × 200 pixels of 4 bits.

**Cut-out (`GOD1`):** the same, with four bytes after the signature.

| Offset | Meaning |
|---|---|
| 4 | row that the cut-out was taken from |
| 5 | column that it was taken from |
| 6 | width |
| 7 | height |
| 8 | packed pixels |

All four count in blocks of 8 pixels. The largest cut-out is 255 blocks, or 2,040 pixels, each way.

**Pixels:** the picture is stored in blocks of 8 × 8 pixels, from left to right and then down. A block is 32 bytes: eight rows of 4 bytes, with the left pixel in the high half of the byte. The values are the computer's 16 colours, sorted by brightness from 0 (black) to 15 (white). In the Commodore's own numbers the order is 0, 6, 9, 11, 2, 4, 8, 12, 14, 10, 5, 15, 3, 7, 13, 1.

**Packing:** the byte `AD` is followed by a count and the byte to repeat. A count of 0 means 256. All other bytes stand for themselves.

**Mouse pointer (`GOD3`), 72 bytes:** the hot spot (x, y) at 4 and 5, the colours of the pointer and its shadow at 6 and 7, and 63 bytes of sprite data at 8.

**Sprite set (`GOD7`):** one byte for each of these fields, then the sprites.

| Offset | Meaning |
|---|---|
| 4, 5 | width and height, in sprites |
| 6 | 0 two colours, 1 multicolour |
| 7 | 1 if sprites are laid over each other |
| 8, 9, 10 | background and the two shared colours |
| 11 | 0 side by side, 1 one below the other |
| 12 | 1 if packed; the makers say this isn't used yet |
| 13, 14, 15 | frames in the animation, frames in this file, files that follow |
| 16 | speed of the animation; higher is slower, 0 is a still picture |
| 17 | number of sprites in the animation |
| 18 | table of sprite numbers, at most 80 |
| | 64 bytes for each sprite; the last one is its own colour |

## Open questions and notes

- The makers' table gives the size of a cut-out as width × height × 8 bytes. Their other page says that a block takes 32 bytes, and RECOIL reads 32.
- RECOIL also opens plain files of 32,002 bytes, with two bytes in front of the pixels. The makers' pages don't mention them.

## Sources

- Date: <https://csdb.dk/release/?id=19206>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GoDot), CC0
- [dexvert: `src/format/image/goDot4bt.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/goDot4bt.js)
- [recoil: `recoil.fu` line 10640](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10640)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 178
- [GoDot's 4Bit Graphics Format](https://web.archive.org/web/20160312002720/http://godot64.de/english/4bit.htm) (archived)
- [GoDots 4Bit-Grafikformat](https://www.godot64.de/german/4bit.htm) (German)
- [GoDots Dateiformate](https://godot64.de/german/4bitformate.htm) (German)
