---
id: daisy-dot-iii-font
name: "Daisy-Dot III font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["nlq", "nl2", "nl3", "nl4"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Roy Goldman"]
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: ["fmt/1547"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Daisy-Dot III font

Letters for Daisy-Dot III, a program by Roy Goldman that printed text in good quality on dot-matrix printers from an Atari 8-bit computer. The format is newer than the one of [Daisy-Dot I and II](../a/atari-8-bit-daisy-dot-font.md) and allows larger letters.

## How to recognise it

Begins `33 9B`: the digit `3` and the end-of-line byte of Atari computers. Files of a magnified font begin `42 9B`, with a `B`. The extension is `.nlq`; the later parts of a magnified font have `.nl2`, `.nl3` and `.nl4`.

## Versions and variants

| Kind | First bytes | Height | Files |
|---|---|---|---|
| standard | `33 9B` | up to 32 rows | one |
| magnified | `42 9B` | up to 128 rows | up to four, with 32 rows each |

The magnified kind comes from the DD3 Magnifier, one of the program's font tools. If the result has no more than 32 rows, it is saved as a standard font.

PRONOM gives the older fonts a number of their own, [fmt/1546](https://pronom.nationalarchives.gov.uk/fmt/1546).

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit) | reads standard and magnified fonts |
| Daisy-Dot III | the original program; its font tools could also change Atari screen fonts into this format |

RECOIL reads only the older fonts. No files have been opened to test this.

## Documentation

- [Manual of Daisy-Dot III](https://archive.org/stream/daisydotiiii/Daisy%20Dot%20III_djvu.txt), Roy Goldman, part IV: the author's description of all three font formats. The text was read by a machine and has errors
- [monobit: `daisydot.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apps/daisydot.py): a reader
- [Antic, April/May 1990](https://www.atarimagazines.com/v9n1/newproducts.php): what was new in the program

## Samples

- [A disk of fonts](https://archive.org/details/a8b_misc_ddiii_b): `MADRID.NLQ`, `PICA10.NLQ`, `POET.NLQ` and others (not opened)
- [A disk of the ABBUC club](https://archive.org/details/a8b_abbuc_319_a): `OBSERVER.NLQ`, `OHIO2.NLQ`, `OLDENGC.NLQ` and others. Whether some are in the older format was not checked (not opened)

## Original software

- [Daisy-Dot III](https://archive.org/details/DaisyDotIII), Roy Goldman, 1990, four disk sides from the author, for the Atari 8-bit

It was not opened for this page.

## Related formats

- [Daisy-Dot font](../a/atari-8-bit-daisy-dot-font.md): the format of versions I and II

## Technical specification

From the manual and monobit's source. All numbers are single bytes.

After the two bytes at the start come 90 letters: the ASCII characters 33 to 95, 97 to 122 and 124. Each one has:

| Size | Meaning |
|---|---|
| 1 | width w, 1 to 32 dots; plus 64 if the letter has four passes |
| w | first pass |
| w | second pass |
| w | third pass, only with the 64 |
| w | fourth pass, only with the 64 |

A byte of a pass is a column of 8 dots. The highest bit is the top one. The first pass holds rows 0, 2, 4 and so on of the upper 16 rows, the second rows 1, 3, 5. The third and fourth do the same for the lower 16 rows. Unlike in the older format, no `9B` stands after a letter.

Three more bytes end the file:

| Meaning | Standard | Magnified |
|---|---|---|
| height, less one | 1 to 31 | 1 to 127 in the first file, 31 in the others |
| row of the underline | 1 to 31 | 1 to 127, the same in every file |
| width of the space | 1 to 32 | 1 to 32, the same in every file |

The space has no dots in the file. A magnified font has (height + 1) / 32 files, rounded up. Each has the same layout as a standard font and holds the next 32 rows down.

The values 13 and 155 must not occur in the dots; the program doesn't check for them.

## Open questions and notes

- The machine-read manual says that 64 is added for letters of more than 18 rows. Its next paragraph says that two passes are enough for 16, so 18 is probably a reading error.
- PRONOM's text for [fmt/1547](https://pronom.nationalarchives.gov.uk/fmt/1547) says that the digit 3 and `9B` mark versions I and II. The entry itself is named after version III, and the manual agrees with that.

## Sources

- Date: [Antic, April/May 1990](https://www.atarimagazines.com/v9n1/newproducts.php)
- [PRONOM fmt/1547](https://pronom.nationalarchives.gov.uk/fmt/1547.xml)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18484) (`DecodeNlq` asks for the older signature)
- [Manual of Daisy-Dot III](https://archive.org/stream/daisydotiiii/Daisy%20Dot%20III_djvu.txt)
- [monobit: `daisydot.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apps/daisydot.py)
