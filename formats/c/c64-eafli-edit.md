---
id: c64-eafli-edit
name: "C64 EAFLI Edit"
also_known_as: ["Extended Advanced FLI"]
kinds: ["raster"]
extensions: ["eaf"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["John \"Graham\" Selck"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification"]
---

# C64 EAFLI Edit

A picture of EAFLI Edit, a drawing program for the Commodore 64 by Graham of the group Oxyron. EAFLI adds a layer of sprites to a high-resolution picture that has new colours on every line, so that a square of 8 × 8 pixels isn't limited to two colours.

## How to recognise it

There is no signature. The file is a copy of memory: its first two bytes are the load address `00 80` (`$8000`). A file that ends at `$BF3F` has 16,194 bytes with the address. The ending `.eaf` is what the C64 format list uses on other computers.

## Versions and variants

Version 1.0 is the one in the C64 format list.

## What opens it

No program that reads these files was found.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout, without the place of the sprites

## Samples

None recorded yet.

## Original software

- [EAFLI-editor.sfx](https://www.zimmers.net/anonftp/pub/cbm/c64/graphics/editors/index.html) in the C64 collection of zimmers.net. Its list says that the archive also has a text about the program and the source of a viewer.

## Related formats

- [AFLI-Editor](../a/afli-editor.md): the same kind of picture without the sprites
- [C64 UFLI-editor](../c/c64-ufli-editor.md) and [C64 MUFLI Editor](../c/c64-mufli-editor.md): other ways to join FLI and sprites
- [Flexible Line Interpretation](../f/flexible-line-interpretation.md): the trick behind all of them

## Technical specification

From the C64 format list. All numbers are places in memory; the place in the file is the same minus `$8000`, plus 2 for the load address.

| Memory | Content |
| --- | --- |
| `$8000`–`$9FFF` | eight sets of colours, 1,024 bytes apart |
| `$A000`–`$BF3F` | bitmap, 8,000 bytes, 1 bit for each pixel |

Each of the eight blocks has the same parts:

| Place in the block | Content |
| --- | --- |
| 0–999 | the two colours of each square of 8 × 8 pixels, for one of its eight lines |
| 1,016–1,023 | the numbers of the eight sprites |

The sprite numbers are `07` to `0E` in blocks 1, 3, 5 and 7, and `17` to `1E` in blocks 2, 4, 6 and 8.

On this computer a colour byte of a high-resolution picture has the colour of the set pixels in its high half, and the other colour in its low half.

## Open questions and notes

- The list itself asks how the sprites are stored. The C64 counts sprites in steps of 64 bytes from the start of the 16 KB that the video chip sees. If that is `$8000` here, numbers `07` to `1E` lie between `$81C0` and `$87BF`, where the list has the first two sets of colours. So either the sprites are elsewhere, or the numbers are changed when the picture is shown. The source of the viewer in the archive should settle this; it wasn't opened.
- The list doesn't say where the colour of the sprites is.
- One web search and one code search found no program for other computers that reads these files. RECOIL and View64 don't list them.

## Sources

- Date: no source
- [zimmers.net: list of C64 graphics editors](https://www.zimmers.net/anonftp/pub/cbm/c64/graphics/editors/index.html)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
