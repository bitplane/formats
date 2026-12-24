---
id: drazpaint
name: "Drazpaint"
also_known_as: []
kinds: ["raster"]
extensions: ["drz", "drp"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "<=1994"
date_basis: "sourced"
registry_ids:
  just_solve: "Drazpaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["drazPaint"]
opened_by: "open tool"
status: researched
needs: []
---

# Drazpaint

Drazpaint is a paint program for the Commodore 64. Its pictures are in the machine's multicolour mode, 160 by 200.

## How to recognise it

Files start with the load address `00 58`. Packed files then have the text `DRAZPAINT`.

Names other tools give it: `Drazpaint`, `Draz Paint :drz:`.

## Versions and variants

Files are plain (10,051 bytes) or packed, with the text `DRAZPAINT 1.4`. RECOIL treats the extensions `.drz` and `.drp` the same.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: packed and plain; read only |
| abydosconvert | decodes the picture |
| view64 | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout and the lengths that two versions save
- [GoDot: DrazPaint and DrazLace loader](https://www.godot64.de/german/l_draz.htm): the parts of the file (in German)

## Samples

- [dexvert samples: drazPaint](https://sembiance.com/fileFormatSamples/image/drazPaint/)

## Original software

- [Drazpaint 1.3](https://csdb.dk/release/?id=109651), Commodore 64 (CSDb blocks automated requests, so this was not opened again)

## Related formats

- [Drazlace](../d/drazlace.md): two-frame format, packed the same way

## Technical specification

| Offset | Memory | Content |
|---|---|---|
| 0 | | load address `00 58` |
| 2 | `$5800` | colour memory, 1,000 bytes |
| 1,026 | `$5C00` | screen memory, 1,000 bytes |
| 2,050 | `$6000` | bitmap, 8,000 bytes |
| 10,050 | `$7F40` | background |

The picture has 160 × 200 pixels with 2 bits each: 00 is the background, 01 the high half of the byte in the screen memory, 10 its low half and 11 the colour memory. Version 1.3 saves the memory from `$5800` to `$7FFE`, version 2.0 to `$7F40`. Files of version 2.0 have 10,051 bytes, the length that RECOIL reads.

A packed file has the 13 characters `DRAZPAINT 1.4` at offset 2, a mark at 15 and the data from 16 on: the mark is followed by a count and the byte to repeat, other bytes stand for themselves. The result is a plain file from offset 2 on.

## Open questions and notes

- The C64 format list names the files of versions 1.5 and 2.0 with the extension `.drp`, packed and plain, among those that nobody has described.

## Sources

- Date: <https://csdb.dk/release/?id=109652>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Drazpaint), CC0
- [dexvert: `src/format/image/drazPaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/drazPaint.js)
- [recoil: `recoil.fu` line 11077](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11077)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 127
- [RECOIL: `recoil.fu` line 1093](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L1093) (packing)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [GoDot: DrazPaint and DrazLace loader](https://www.godot64.de/german/l_draz.htm)
