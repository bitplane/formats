---
id: drazlace
name: "Drazlace"
also_known_as: []
kinds: ["raster"]
extensions: ["drl", "dlp"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "Drazlace"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["drazlace"]
opened_by: "open tool"
status: researched
needs: []
---

# Drazlace

Drazlace is a graphics program for the Commodore 64. Its pictures show two multicolour frames in turn, and the second can be moved sideways by a small step, so that they look finer and have more colours.

## How to recognise it

`.drl` files begin with `0x00 XDRAZLACE!`

Names other tools give it: `Drazlace bitmap`.

## Versions and variants

Files are plain (18,242 bytes) or packed, with the text `DRAZLACE! 1.0`. RECOIL treats the extensions `.drl` and `.dlp` the same.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: packed and plain; read only |
| view64 | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout and the packing
- [GoDot: DrazPaint and DrazLace loader](https://www.godot64.de/german/l_draz.htm): the parts of the file, and what the second bitmap is for (in German)

## Samples

- [dexvert samples: drazlace](https://sembiance.com/fileFormatSamples/image/drazlace/)

## Original software

- [Drazlace 1.0](https://csdb.dk/release/?id=48353), Commodore 64 (CSDb blocks automated requests, so this was not opened again)

## Related formats

- [Drazpaint](../d/drazpaint.md): single-frame format, packed the same way

## Technical specification

A plain file has 18,242 bytes:

| Offset | Memory | Content |
|---|---|---|
| 0 | | load address `00 58` |
| 2 | `$5800` | colour memory, 1,000 bytes |
| 1,026 | `$5C00` | screen memory, 1,000 bytes |
| 2,050 | `$6000` | first bitmap, 8,000 bytes |
| 10,050 | `$7F40` | background |
| 10,052 | `$7F42` | 1 if the second picture is moved to the right by half of a wide pixel, otherwise 0 |
| 10,242 | `$8000` | second bitmap, 8,000 bytes |

Both pictures are in the multicolour mode and share the colours: 00 is the background, 01 the high half of the byte in the screen memory, 10 its low half and 11 the colour memory.

A packed file has the 13 characters `DRAZLACE! 1.0` at offset 2, a mark at 15 and the data from 16 on: the mark is followed by a count and the byte to repeat, other bytes stand for themselves. The result is a plain file from offset 2 on.

## Open questions and notes

- The C64 format list knows the byte at `$7F42`, but asks which bit does what. RECOIL accepts only 0 and 1.

## Sources

- Date: <https://csdb.dk/release/?id=48353>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Drazlace), CC0
- [dexvert: `src/format/image/drazlace.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/drazlace.js)
- [recoil: `recoil.fu` line 11085](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11085)
- [RECOIL: `recoil.fu` line 1093](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L1093) (packing)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [GoDot: DrazPaint and DrazLace loader](https://www.godot64.de/german/l_draz.htm)
