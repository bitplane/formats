---
id: fli-graph
name: "FLI Graph"
also_known_as: []
kinds: ["raster"]
extensions: ["bml", "fli"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Blackmail"]
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: "FLI Graph"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fliGraph"]
opened_by: "open tool"
status: researched
needs: []
---

# FLI Graph

FLI Graph is a paint program for the Commodore 64. It uses [Flexible Line Interpretation](../f/flexible-line-interpretation.md), a trick that allows more colours close together.

## How to recognise it

A plain `.bml` file is exactly 17,474 bytes long. Packed ones can have any size.

A `.fli` file of 17,409 bytes has the layout of [FLI Designer 2](../c/c64-fli-designer-2.md) instead.

Names other tools give it: `FLI :bfli:`.

## Versions and variants

| Extension | Difference | Source |
|---|---|---|
| `.bml` | plain, 17,474 bytes, with a background colour for each line; GoDot calls these files `.fli` | RECOIL, GoDot |
| `.bml` | packed | RECOIL, GoDot |
| `.vic` | plain, 17,665 or 17,666 bytes, the same layout with more bytes at the end | RECOIL |
| `.fli` | plain, 17,409 bytes, without background colours; this is the layout of [FLI Designer 2](../c/c64-fli-designer-2.md) | RECOIL, C64 format list |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: all three kinds; read only |
| view64 | decodes the picture |
| XnView | named in its format list, depth unknown |
| Konvertor (Windows, closed) | reads `.bml`, by its own list, under the name "Blackmail" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout and the packing, for version 2.2
- [GoDot: FLI Graph loader](https://www.godot64.de/german/l_funetfli.htm): the parts of plain and packed files (in German)
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which names `.bml`

## Samples

- [dexvert samples: fliGraph](https://sembiance.com/fileFormatSamples/image/fliGraph/)

## Original software

- [FLI Graph 1.1](https://commodore.software/downloads/download/43-hi-res-graphics-editors/729-fli-graph-v1-1), Commodore 64
- [FLI Graph 1.8](https://csdb.dk/release/?id=47644) and [2.2 by Black Mail](https://csdb.dk/release/?id=3773) (CSDb blocks automated requests, so this was not opened again)

## Related formats

- [Flexible Line Interpretation](../f/flexible-line-interpretation.md)

## Technical specification

### Plain

| Offset | Memory | Content |
|---|---|---|
| 0 | | load address `00 3B` |
| 2 | `$3B00` | background colours, one for each of the 200 lines |
| 258 | `$3C00` | colour memory, 1,000 bytes |
| 1,282 | `$4000` | eight sets of screen colours, 1,024 bytes apart; set n is for the lines whose number modulo 8 is n |
| 9,474 | `$6000` | bitmap, 8,000 bytes |

The picture is in the multicolour mode, 2 bits for each pixel: 00 is the background of the line, 01 the high half of the byte in the screen colours, 10 its low half, 11 the colour memory. The first three squares of each row can't get new colours in time, so RECOIL leaves them out and shows 148 × 200 pixels.

### Packed

| Offset | Memory | Content |
|---|---|---|
| 0 | | load address `F0 38` |
| 2 | `$38F0` | mark |
| 3 | `$38F1` | end address of the packed data |
| 5 | `$38F3` | end address of the unpacked data, `$7F3F` |
| 7 | `$38F5` | 11 bytes `FF` |

The data is read from the end of the file towards the start, and the picture is written from its end as well. In the file a run is the byte to repeat, the count (0 means 256) and the mark. Other bytes stand for themselves. The result starts with the background colours.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://csdb.dk/release/?id=47644>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FLI_Graph), CC0
- [dexvert: `src/format/image/fliGraph.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/fliGraph.js)
- [recoil: `recoil.fu` line 11200](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11200)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 64
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [GoDot: FLI Graph loader](https://www.godot64.de/german/l_funetfli.htm)
