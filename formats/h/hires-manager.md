---
id: hires-manager
name: "Hires Manager"
also_known_as: []
kinds: ["raster"]
extensions: ["him"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "?1994"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Hires Manager"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["him"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Hires Manager

Hires Manager is a graphics program for the Commodore 64.

## How to recognise it

`.him` files begin with `0x0040`.

## Versions and variants

Files can be plain (16,385 bytes, with `FF` at offset 3) or packed (`F2 7F` at offset 4).

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| view64 | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout and the packing
- [GoDot: Hires Manager loader](https://www.godot64.de/german/l_hmanr.htm): the plain kind (in German)

## Samples

- [dexvert samples: him](https://sembiance.com/fileFormatSamples/image/him/)

## Original software

- [Hires Manager 1.0](https://csdb.dk/release/?id=73020), Commodore 64 (CSDb blocks automated requests, so this was not opened again)

## Related formats

None recorded yet.

## Technical specification

**Plain files** have 16,385 bytes and the load address `$4000`. The bitmap starts at offset 2, eight sets of colours at 8,194 (`$6000`), 1,024 bytes apart, one for each line of a square. A set bit takes the high half of the colour byte, a clear bit the low half. The program doesn't use the first row of squares, so the picture has 192 lines, and the byte at offset 3, inside that row, is free: `FF` there marks a plain file. On disk such a file takes 65 blocks, and its name has `(^)` in it.

**Packed files** have the address of the end of the packed data at offset 2 and `F2 7F` at offset 4, the end of the unpacked data plus one. RECOIL checks that the first number is the file length plus `$3FFD`. The packed data starts at offset 18. It is read from the last byte of the file towards the start, and the picture is also written from its end:

- `00`, count, byte: the byte is repeated count times
- any other byte n: n − 1 bytes follow that stand for themselves

The unpacked data ends at `$7FF1`, and nothing is stored for the empty first row of the bitmap.

In RECOIL's picture the first three squares of each row are left out, because the video chip can't show new colours there.

## Open questions and notes

- The C64 format list writes the plain runs as "count + 1, data" in the order of the memory, and calls the packer faulty, because a run can overlap with the next one.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Hires_Manager), CC0
- [dexvert: `src/format/image/him.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/him.js)
- [recoil: `recoil.fu` line 11143](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11143)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [GoDot: Hires Manager loader](https://www.godot64.de/german/l_hmanr.htm)
