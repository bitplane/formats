---
id: flip
name: "FLIP"
also_known_as: []
kinds: ["animation"]
extensions: ["fbi"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "FLIP"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fbi"]
opened_by: "open tool"
status: researched
needs: []
---

# FLIP

FLIP is a paint program for the Commodore 64. It uses [Flexible Line Interpretation](../f/flexible-line-interpretation.md), a trick that allows more colours close together.

## How to recognise it

Extension `.fbi`. Packed files begin with `F0 38`, the load address, plain ones with `00 3C`. [Image System](../i/image-system.md) pictures also start with `00 3C`. On the C64 the names start with `[bi]`.

Names other tools give it: `SysEx File` (wrong), `FLIP Bitmap`.

## Versions and variants

| Kind | Load address | Read by |
|---|---|---|
| packed | `$38F0` | RECOIL, GoDot |
| plain, 68 blocks on disk | `$3C00` | GoDot |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GoDot: FLI Painter loader](https://www.godot64.de/german/l_flipr.htm): the parts of plain and packed files, and names on disk (in German)

## Samples

- [dexvert samples: fbi](https://sembiance.com/fileFormatSamples/image/fbi/)

## Original software

- [FLIP 1.33](https://csdb.dk/release/?id=158849), Commodore 64 (CSDb blocks automated requests, so this was not opened again)

## Related formats

- [Flexible Line Interpretation](../f/flexible-line-interpretation.md)
- [FLI Graph](../f/fli-graph.md): packed in the same way

## Technical specification

A packed file:

| Offset | Memory | Content |
|---|---|---|
| 0 | | load address `F0 38` |
| 2 | `$38F0` | mark |
| 3 | `$38F1` | end address of the packed data |
| 5 | `$38F3` | end address of the unpacked data |
| 7 | `$38F5` | 11 bytes `00` |

The data is read from the end of the file towards the start, and the picture is written from its end as well. In the file a run is the byte to repeat, the count (0 means 256) and the mark. Other bytes stand for themselves.

The unpacked picture has 17,216 bytes. In a plain file it follows the load address `00 3C`.

| Place | Content |
|---|---|
| 0 | colour memory, 1,000 bytes |
| 1,024 | eight sets of screen colours, 1,024 bytes apart; set n is for the lines whose number modulo 8 is n |
| 9,216 | bitmap, 8,000 bytes |

The picture is in the multicolour mode, 2 bits for each pixel: 00 is black, 01 the high half of the byte in the screen colours, 10 its low half, 11 the colour memory. The first three squares of each row can't get new colours in time, so RECOIL leaves them out and shows 148 × 200 pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/FLIP>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FLIP), CC0
- [recoil: `recoil.fu` line 11190](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11190)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (FLIP Bitmap)
- [GoDot: FLI Painter loader](https://www.godot64.de/german/l_flipr.htm)
