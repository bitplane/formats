---
id: c64-fli-designer-2
name: "C64 FLI Designer 2"
also_known_as: []
kinds: ["raster"]
extensions: ["fd2", "fli"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["FBI Crew"]
first_released: "<=1990"
date_basis: "sourced limit: the year in the title of the [disk with FLI Designer 2.0](https://archive.org/details/d64_FLI-Designer_v2.0_1990_FBI_Crew)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# C64 FLI Designer 2

A picture from FLI Designer 2, a drawing program for the Commodore 64. It shows more colours than the computer normally can.

## How to recognise it

There is no signature. The file has exactly 17,218 bytes (`.fd2`) or 17,409 bytes (`.fli`).

## Versions and variants

| Extension | Load address | Length in RECOIL | Program, in the C64 format list |
|---|---|---|---|
| `.fd2` | `$3C00` | 17,218 bytes | FLI Designer 1.1 and 2.0 |
| `.fli` | `$3FF0` | 17,409 bytes | FLI Designer 2 |

GoDot's page gives `$3C00` to FLI Designer 1 and `$3FF0` to FLI Designer 2.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 17,218 or 17,409 bytes, multicolour FLI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeFli`
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout of `.fd2` and `.fli` files
- [GoDot: FLI Designer loader](https://www.godot64.de/german/l_flidesgn.htm): the parts of the file and both load addresses (in German)

## Samples

None recorded yet.

## Original software

- [FLI Designer 2.0](https://archive.org/details/d64_FLI-Designer_v2.0_1990_FBI_Crew), FBI Crew, 1990, for the Commodore 64
- [FLI Designer 1.1](https://archive.org/details/d64_FLI-Designer_V1.1_1989_FBI_Crew), 1989

None of them was opened for this page.

## Related formats

- [FLI](../f/flexible-line-interpretation.md): the trick that it uses, new colours for each line
- [C64 FLI raw screen](../c/c64-fli-raw-screen.md): the same layout with a longer file

## Technical specification

Both kinds have the same layout, only at another place in memory:

| Offset | Memory, `.fd2` | Memory, `.fli` | Content |
|---|---|---|---|
| 0 | | | load address |
| 2 | `$3C00` | `$3FF0` | colour memory, 1,000 bytes |
| 1,026 | `$4000` | `$43F0` | eight sets of screen colours, 1,024 bytes apart; set n is for the lines whose number modulo 8 is n |
| 9,218 | `$6000` | `$63F0` | bitmap, 8,000 bytes |

The picture is in the multicolour mode, 2 bits for each pixel: 00 is black, 01 the high half of the byte in the screen colours, 10 its low half, 11 the colour memory. The first three squares of each row can't get new colours in time, so RECOIL leaves them out and shows 148 × 200 pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: the year in the title of the [disk with FLI Designer 2.0](https://archive.org/details/d64_FLI-Designer_v2.0_1990_FBI_Crew); the first survey named <https://csdb.dk/release/?id=98073>, a site that refuses automated readers
- [recoil: `recoil.fu` line 11179](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11179)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
- [GoDot: FLI Designer loader](https://www.godot64.de/german/l_flidesgn.htm)
