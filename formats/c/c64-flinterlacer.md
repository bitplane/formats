---
id: c64-flinterlacer
name: "C64 Flinterlacer"
also_known_as: ["FLINT"]
kinds: ["raster"]
extensions: ["fin"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Digital Excess"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "specification", "original software"]
---

# C64 Flinterlacer

A picture of Flinterlacer, a program for the Commodore 64 by the group Digital Excess. The picture is made of two multicolour FLI pictures that are shown in turn, so that their colours seem to mix. Unlike most programs of this kind, it doesn't shift the second one by half a pixel.

## How to recognise it

There is no signature. The file is a copy of memory: its first two bytes are the load address `4E 28` (`$284E`). A file that ends at `$BFE7` has 38,812 bytes with the address. The ending `.fin` is what the C64 format list uses on other computers.

## Versions and variants

Version 1.0 is the one in the C64 format list.

## What opens it

No program that reads these files was found.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker, and the web was searched.

## Related formats

- [Funpaint](../f/funpaint.md), [Gunpaint](../g/gunpaint.md) and [C64 IFLI raw screen](../c/c64-ifli-raw-screen.md): two FLI pictures with a shift of half a pixel
- [Flexible Line Interpretation](../f/flexible-line-interpretation.md): the trick behind them

## Technical specification

From the C64 format list. All numbers are places in memory; the place in the file is the same minus `$284E`, plus 2 for the load address.

| Memory | Content |
| --- | --- |
| `$284E`–`$3FFF` | program code that changes the third colour of the squares |
| `$4000`–`$5F3F` | first bitmap, 8,000 bytes, 2 bits for each pixel |
| `$5F40`–`$5FFF` | a message, 192 bytes |
| `$6000`–`$7FE7` | first eight sets of colours, 1,024 bytes apart |
| `$8000`–`$9F3F` | second bitmap |
| `$9F40`–`$9FFF` | a message, 192 bytes |
| `$B000`–`$BFE7` | second eight sets of colours, as the list has it |

The list describes the kind of picture as two multicolour bitmaps, twice eight sets of colours and two sets of the third colour, without a shift.

## Open questions and notes

- `$B000` to `$BFE7` is room for four sets of colours, not for eight. `$A000` would fit and leave no gap after the second message, so the list probably has a slip here. No file was looked at.
- Neither set of the third colour has a place of its own in the list. The code at the start of the file changes this colour while the picture is shown, so the values are probably inside that code. How to get them out isn't described.
- One web search and one code search found no reader; RECOIL and View64 don't list the format.

## Sources

- Date: no source
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
