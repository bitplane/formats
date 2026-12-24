---
id: funpaint
name: "Funpaint"
also_known_as: []
kinds: ["raster"]
extensions: ["fp2", "fun"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Manfred Trenz"]
first_released: "<=1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Funpaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["funpaint"]
opened_by: "open tool"
status: researched
needs: []
---

# Funpaint

Funpaint is a picture format of the paint program FunPaint II for the Commodore 64. It shows two pictures in turn, which gives the eye more colours. A picture is 296 by 200 pixels.

## How to recognise it

Extension `.fp2` or `.fun`. `FUNPAINT (MT) ` is at offset 2. [Funny Paint](../f/funny-paint.md) for the Atari Falcon also uses `.fun`.

Names other tools give it: `Funpaint 2 bitmap`, `Fun Painter II :fp2:`.

## Versions and variants

There is a plain kind, 33,694 bytes long, and a packed one (RECOIL).

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain and packed; read only |
| view64 | decodes the picture |
| XnView | named in its format list, depth unknown |
| Tom's Editor | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout and the packing
- [GoDot: IFLI loader](https://www.godot64.de/german/l_ifli.htm): the parts of the file and its name on disk, next to those of [Gunpaint](../g/gunpaint.md), [XRay64](../x/xray-fli.md) and [Pixel Perfect](../p/pixel-perfect.md) (in German)

## Samples

- <http://whatis.rest7.com/how-to-open-FP2-file>
- [dexvert samples: funpaint](https://sembiance.com/fileFormatSamples/image/funpaint/)

## Original software

- [FunPaint II](https://csdb.dk/release/?id=11126), Commodore 64 (CSDb blocks automated requests, so this was not opened again)

## Related formats

- [Flexible Line Interpretation](../f/flexible-line-interpretation.md): the graphics trick that it uses
- [Gunpaint](../g/gunpaint.md): a similar format

## Technical specification

A plain file has 33,694 bytes:

| Offset | Memory | Content |
|---|---|---|
| 0 | | load address `F0 3F` |
| 2 | `$3FF0` | `FUNPAINT (MT) `, with a space at the end |
| 16 | `$3FFE` | 0 for a plain file, otherwise packed |
| 17 | `$3FFF` | mark for the packing |
| 18 | `$4000` | first picture: eight sets of screen colours, 1,024 bytes apart |
| 8,210 | `$6000` | first picture: bitmap, 8,000 bytes |
| 16,218 | `$7F48` | background colours, 100 bytes |
| 16,402 | `$8000` | colour memory for both pictures, 1,000 bytes |
| 17,402 | `$83E8` | second picture: eight sets of screen colours |
| 25,594 | `$A3E8` | second picture: bitmap, 8,000 bytes |
| 33,594 | `$C328` | background colours, 100 bytes |

The two pictures are shown in turn, in RECOIL the second one moved to the right by half of a wide pixel. Both are in the multicolour mode, 2 bits for each pixel: 00 is the background of the line, 01 the high half of the byte in the screen colours, 10 its low half, 11 the colour memory. Set n of the screen colours is for the lines whose number modulo 8 is n. The first three squares of each row can't get new colours in time, so 296 × 200 pixels remain.

In a packed file, everything from offset 18 on is packed: the mark is followed by a count and the byte to repeat, other bytes stand for themselves.

## Open questions and notes

- The C64 format list says that many programs read the background colours from the wrong place or ignore them, and that its own addresses might be wrong too. RECOIL takes black for all lines.

## Sources

- Date: <https://csdb.dk/release/?id=11126>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Funpaint), CC0
- [dexvert: `src/format/image/funpaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/funpaint.js)
- [recoil: `recoil.fu` line 11286](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11286)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 165
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Funpaint 2 bitmap)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [GoDot: IFLI loader](https://www.godot64.de/german/l_ifli.htm)
