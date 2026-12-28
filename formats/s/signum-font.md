---
id: signum-font
name: "Signum font (E24, P9, P24, L30)"
also_known_as: ["Signum!2 character set"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["e24", "p9", "p24", "l30"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Application Systems Heidelberg"]
first_released: "<=1987"
date_basis: "sourced limit: the date of Signum 2.00 in the TOSEC collection, 6 November 1987"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# Signum font (E24, P9, P24, L30)

The fonts of Signum, a word processor for the Atari ST. Each font is a set of files with the same name: one for the screen and one for each kind of printer. The files do not say what a character means, only which key it belongs to.

## How to recognise it

| First 8 bytes | Extension | For |
|---|---|---|
| `eset0001` | `.e24` | screen |
| `ps090001` | `.p9` | printers with 9 needles |
| `ps240001` | `.p24` | printers with 24 needles |
| `ls300001` | `.l30` | laser printers, 300 dots per inch |

## Versions and variants

The four kinds above belong to Signum!2. The fonts of Signum!3 and 4 are different files. TrID knows them by `chset001` at offset 2, with the endings `.s01`, `.24p`, `.30l` and `.9p`. Nothing more was found about their layout.

## What opens it

| Program | What it does |
|---|---|
| [Signum Document Toolbox](https://github.com/Xiphoseer/sdo-tool) | reads all four kinds, and writes the printer fonts |
| [monobit](https://github.com/robhagemans/monobit) | reads all four kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Signum Document Toolbox: [screen fonts](https://sdo.dseiler.eu/formats/eset.html), [printer fonts](https://sdo.dseiler.eu/formats/pset.html), [codes and keys](https://sdo.dseiler.eu/chsets/index.html)
- its source, [`editor.rs`](https://github.com/Xiphoseer/sdo-tool/blob/47826eb3ee9c99182f249431654131b37d0988c5/crates/signum/src/chsets/editor.rs) and [`printer.rs`](https://github.com/Xiphoseer/sdo-tool/blob/47826eb3ee9c99182f249431654131b37d0988c5/crates/signum/src/chsets/printer.rs)
- monobit, [`signum.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apps/signum.py)

## Samples

- The [Atari ST collection of TOSEC](https://archive.org/details/Atari_ST_TOSEC_2012_04_23) has `Signum Fonts Collection Disk 1` and `Disk 2` in the folder `Compilations/Applications/Applications`

## Original software

- The [Atari ST collection of TOSEC](https://archive.org/details/Atari_ST_TOSEC_2012_04_23) has `Signum v2.00 (1987-11-06)`, `Signum v2.01 (1988-02-23)` in German on two disks and `Signum v4.00 (1997-04-03)`, in its folders for applications
- [Scarabus](https://archive.org/details/Scarabus) (Atari ST): an editor for the fonts

Signum 2.00 is there only in copies marked as bad. Changed copy: Signum! 3 is there only as a cracked version by Elite; no unchanged copy was found in that list. No program was opened for this page.

## Related formats

None known.

## Technical specification

Numbers of 4 bytes have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | mark |
| 8 | 4 | 128 |
| 12 | 128 | not known |
| 140 | 4 | size of the character data |
| 144 | 127 × 4 | places of the characters 1 to 127 in the data |
| 652 | | character data |

Character 0 has no place of its own in the list. It is always at the start of the data, and it is empty.

**Character**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | rows left empty at the top of the line |
| 1 | 1 | number of rows |
| 2 | 1 | screen: step to the next character in pixels. Printer: bytes per row |
| 3 | 1 | nearly always 0 |
| 4 | | rows, from the top |

A row of a screen font always has 2 bytes. The highest bit is the left pixel, and 1 is ink. If a picture has an odd number of bytes, one more follows.

The printer files do not say how far to move after a character. Rows are counted from the top of a box whose height depends on the kind:

| | Resolution | Height of the box | Baseline |
|---|---|---|---|
| screen | | 24 | |
| 9 needles | 240 × 216 | 48 | 35 |
| 24 needles | 360 × 360 | 80 | 58 |
| laser | 300 × 300 | 68 | 48 |

## Open questions and notes

- The documentation gives the number at offset 8 as 0x00000010 and calls it 128. Both programs expect 128, which is 0x80.
- The table of heights is from the Toolbox. monobit has the baseline of 9 needles at 36, guesses 18 for the screen, and reads 127 characters instead of 128.

## Sources

- monobit's source names the pages of the Signum Document Toolbox as its base
- [screen fonts](https://sdo.dseiler.eu/formats/eset.html)
- [printer fonts](https://sdo.dseiler.eu/formats/pset.html)
- [codes and keys](https://sdo.dseiler.eu/chsets/index.html)
- [`editor.rs`](https://github.com/Xiphoseer/sdo-tool/blob/47826eb3ee9c99182f249431654131b37d0988c5/crates/signum/src/chsets/editor.rs)
- [`printer.rs`](https://github.com/Xiphoseer/sdo-tool/blob/47826eb3ee9c99182f249431654131b37d0988c5/crates/signum/src/chsets/printer.rs)
- [`signum.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apps/signum.py)
- Fonts of Signum!3 and 4: [TrID](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/font-signum!3.trid.xml), from 187 files
- [Atari ST collection of TOSEC](https://archive.org/details/Atari_ST_TOSEC_2012_04_23): versions and dates
