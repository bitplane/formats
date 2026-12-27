---
id: c64-ifli-raw-screen
name: "C64 IFLI raw screen"
also_known_as: ["IFLI raw"]
kinds: ["raster"]
extensions: ["raw"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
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
needs: ["date", "samples", "original software"]
---

# C64 IFLI raw screen

A copy of the memory of a Commodore 64 that shows an IFLI picture: two multicolour FLI pictures, shown in turn and half a pixel apart. It isn't tied to one program.

## How to recognise it

There is no signature. The first two bytes are the load address `00 40` (`$4000`). A file that ends at `$FF3F` has 48,962 bytes with the address.

## Versions and variants

None are known.

## What opens it

No program that reads these files was found.

## Documentation

- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: the memory layout, under "Generic IFLI RAW format"

## Samples

None recorded yet.

## Original software

This is a plain copy of memory, and which program wrote such files first is not known. The [TOSEC collection for the Commodore 64](https://archive.org/details/Commodore_C64_TOSEC_2012_04_23) has several programs for IFLI pictures among its applications: UIFLI Editor 1.0 by Crest, Bitmap 2 Ifli 3.1 by Bitbreaker, IFLI Ripper 2.0 (1994) by Albion, IFLI to Funpaint Converter (1995) by Fresh and BMP - IFLI 3.0 (2000) by VOZ. Whether one of them uses this layout is not known.

None of them was opened for this page.

## Related formats

- [Funpaint](../f/funpaint.md) and [Gunpaint](../g/gunpaint.md): drawing programs with files of their own for such pictures
- [Pixel Perfect](../p/pixel-perfect.md): another one
- [C64 FLI raw screen](../c/c64-fli-raw-screen.md): the single picture
- [Flexible Line Interpretation](../f/flexible-line-interpretation.md): the trick that both use

## Technical specification

From the C64 format list. All numbers are places in memory; the place in the file is the same minus `$4000`, plus 2 for the load address.

| Memory | Content |
| --- | --- |
| `$4000`–`$5FE7` | first eight sets of colours, 1,024 bytes apart, 1,000 used in each |
| `$6000`–`$7F3F` | first bitmap, 8,000 bytes, 2 bits for each pixel |
| `$8000`–`$83E7` | first set of the third colour, 1,000 bytes |
| `$8400`–`$84C7` | background colour of each of the 200 lines, first picture |
| `$8800`–`$8BE7` | second set of the third colour |
| `$8C00`–`$8CC7` | background colours, second picture |
| `$C000`–`$DFE7` | second eight sets of colours |
| `$E000`–`$FF3F` | second bitmap |

What lies between these parts isn't described.

## Open questions and notes

- The list has two sets of the third colour, and a background colour for each line. The computer has only one memory for the third colour, so a program that shows such a picture has to copy the sets in turn.
- RECOIL also has a reader for `.raw` files, but not of this layout.

## Sources

- Date: no source
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
