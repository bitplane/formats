---
id: c64-hireslace-editor
name: "C64 Hireslace Editor"
also_known_as: []
kinds: ["raster"]
extensions: ["hle", "hil"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Oswald"]
first_released: "~1994"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# C64 Hireslace Editor

A picture for the Commodore 64 made of two fine images shown in turn, so that their colours mix.

## How to recognise it

There is no signature. The file has exactly 32,770 bytes. The extension is `.hle`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one size, 32,770 bytes, two frames |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeHle`
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout, for version 1.5

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the editor, without a result.

## Related formats

- [Vertical Hires Interlace Editor](../c/c64-vertical-hires-interlace-editor.md): the same idea

## Technical specification

| Offset | Memory | Content |
|---|---|---|
| 0 | | load address `00 40` |
| 2 | `$4000` | first picture: bitmap, 8,000 bytes |
| 8,194 | `$6000` | first picture: colours, 1,000 bytes |
| 16,386 | `$8000` | second picture: colours |
| 24,578 | `$A000` | second picture: bitmap |

Each picture has 320 × 200 pixels with one bit each. The bitmap is stored in squares of 8 × 8 pixels, 8 bytes each. Each square has one byte with two colours: the high half for the set bits, the low half for the clear ones.

## Open questions and notes

- The C64 format list gives the extension `.hil` and `$BF3F` as the last address. That makes 32,578 bytes with the load address. RECOIL reads `.hle` files of 32,770 bytes, up to `$BFFF`.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 11041](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11041)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
