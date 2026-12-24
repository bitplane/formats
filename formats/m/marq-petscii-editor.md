---
id: marq-petscii-editor
name: "Marq's PETSCII editor picture"
also_known_as: ["PETSCII `.c` picture"]
kinds: ["text or character art", "animation"]
extensions: ["c"]
mime_types: []
platforms: ["Windows", "macOS", "Linux", "Commodore 64", "Commodore PET", "VIC-20", "Commodore Plus/4"]
developers: ["Markku Reunanen"]
first_released: ">=2013"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Marq's PETSCII editor picture

Pictures and animations made of the letters and signs of Commodore computers, saved as C source text. The editor by Markku "Marq" Reunanen uses this as its own format, so that the files can go straight into a program. Petmate reads and writes them too.

## How to recognise it

Text that starts with `unsigned char`; the editor's own files start with `unsigned char frame0000[]={`. The last line is a comment such as `// META: 40 25 C64 upper`.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| 1 | pictures and the `// META:` line; no version number in the file | [ventti's PETSCII](https://github.com/ventti/petscii/blob/2823dd81391ae641240034a89fef096dea8545dc/machine.pde) |
| 2 | after the pictures come a version number, character sets of the user's own and the size once more; added in 2026 by ventti, who continues the editor | as above |

## What opens it

| Program | What it does |
|---|---|
| PETSCII (Marq) | reads and writes it |
| PETSCII (ventti) | reads and writes both versions |
| Petmate, Petmate 9 | read and write version 1 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ventti's PETSCII: reader and writer](https://github.com/ventti/petscii/blob/2823dd81391ae641240034a89fef096dea8545dc/machine.pde): `load_c`, `save_c` and `save_charsets`
- [ventti's PETSCII: README](https://github.com/ventti/petscii/blob/2823dd81391ae641240034a89fef096dea8545dc/README.md): describes version 2, under "Custom charsets in .c files"
- [Petmate: reader](https://github.com/nurpax/petmate/blob/578a6f37f197781e91849234d1fa29836943330f/src/utils/importers/index.ts): `loadMarqCFramebuf`
- [Petmate: writer](https://github.com/nurpax/petmate/blob/578a6f37f197781e91849234d1fa29836943330f/src/utils/exporters/index.ts): `convertToMarqC`
- [Marq's PETSCII editor](https://www.kameli.net/marq/?page_id=2717): the author's page; the use of the program, not the layout
- [C64-Wiki: Marq's PETSCII editor](https://www.c64-wiki.com/wiki/Marq%27s_PETSCII_editor): the kinds of screen and their sizes

## Samples

- [Examples of ventti's PETSCII](https://github.com/ventti/petscii/tree/2823dd81391ae641240034a89fef096dea8545dc/examples)

## Original software

- [Marq's PETSCII editor](https://www.kameli.net/marq/?page_id=2717): programs and source, under the WTFPL licence
- [ventti's PETSCII](https://github.com/ventti/petscii): a continued version

## Related formats

- [Petmate workspace and PET picture](../p/petmate.md): another editor that uses this format
- [C64 PETSCII Editor screen](../c/c64-petscii-editor.md): a copy of the computer's memory with the same kind of picture

## Technical specification

Each picture is one C array, `frame0000`, `frame0001` and so on; the four digits are hexadecimal in the editor and decimal in Petmate. Several pictures make an animation. The numbers are decimal.

| Part | Lines | Meaning |
| --- | --- | --- |
| start | 1 | `unsigned char frame0000[]={` and, on screens with colour, the comment `// border,bg,chars,colors` |
| colours of the frame | 1 | border and background; only on screens with colour |
| signs | one per row | screen codes, from left to right |
| colours | one per row | colour of each sign; only on screens with colour |
| end | 1 | `};` |

The last line gives width, height, the kind of screen and `upper` (capitals and graphics) or `lower` (small letters and capitals). If the line is missing, the editor takes the size of the screen it is set to; Petmate takes 40 × 25.

| Kind of screen | Computer | Usual size | Colours stored |
| --- | --- | --- | --- |
| `C64` | Commodore 64 | 40 × 25 | yes, 16 |
| `C64FLICKER` | Commodore 64, two pictures in turn | 40 × 25 | yes, 0–45: each number stands for a pair of the 16 colours |
| `DIRART` | list of a disk's files | 16 × 25, at most 144 rows | no |
| `PET` | Commodore PET | 40 × 25 | no |
| `PETHI` | Commodore PET with a wide screen | 80 × 25 | no |
| `PLUS4` | Commodore Plus/4 | 40 × 25 | yes, 0–127 |
| `VIC20` | VIC-20 | 22 × 23 | yes, 16; the signs use the first 8 |

**Version 2** has these lines between the last picture and the comment:

- `static const int version=2;`
- `static const unsigned char charset0000[]={` and 256 lines with 8 numbers each: a character set, one byte per row of 8 pixels, the highest bit on the left. There is one such array for each set in use, and none if all pictures use the computer's own.
- `static const int fonts[]={…};`: for each picture the number of its set, or −1 for the computer's own. It is only there when there are sets.
- `static const int meta[]={40,25,1};`: width, height, and 1 for `upper` or 0 for `lower`. The kind of screen is still read from the comment.

An older version of the editor stops at the first line after a picture that doesn't begin with `unsigned char`, and so shows the picture with the usual signs.

## Open questions and notes

- Petmate looks for the two colours of the frame in every file, whatever the kind of screen. By its code it would read `PET`, `PETHI` and `DIRART` files wrongly. It also has no rule for the added lines of version 2, and by its code it stops with an error there. This hasn't been tried.
- The editor can export C files for a compiler too. Those have other array names and hold a whole small program; they aren't meant to be loaded again.

## Sources

- Date (a limit): [C64-Wiki](https://www.c64-wiki.com/wiki/Marq%27s_PETSCII_editor) gives 2013 for the program
- [ventti's PETSCII: reader and writer](https://github.com/ventti/petscii/blob/2823dd81391ae641240034a89fef096dea8545dc/machine.pde)
- [ventti's PETSCII: README](https://github.com/ventti/petscii/blob/2823dd81391ae641240034a89fef096dea8545dc/README.md)
- [Petmate: reader](https://github.com/nurpax/petmate/blob/578a6f37f197781e91849234d1fa29836943330f/src/utils/importers/index.ts)
- [Petmate: writer](https://github.com/nurpax/petmate/blob/578a6f37f197781e91849234d1fa29836943330f/src/utils/exporters/index.ts)
- [Marq's PETSCII editor](https://www.kameli.net/marq/?page_id=2717)
