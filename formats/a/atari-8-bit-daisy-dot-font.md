---
id: atari-8-bit-daisy-dot-font
name: "Atari 8-bit Daisy-Dot font"
also_known_as: ["NLQ", "DAISY-DOT"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["nlq"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Roy Goldman"]
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: ["fmt/1546"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Atari 8-bit Daisy-Dot font

Letters for Daisy-Dot, a program by Roy Goldman that printed text in good quality on dot-matrix printers from an Atari 8-bit computer.

## How to recognise it

Fonts start with the text `DAISY-DOT NLQ FONT` and the byte `9B`, and have the extension `.nlq`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| first | 1986 | Written in BASIC, with two fonts; given to few people | [manual of Daisy-Dot III](https://archive.org/stream/daisydotiiii/Daisy%20Dot%20III_djvu.txt) |
| I and II | March and December 1987 | Starts with `DAISY-DOT NLQ FONT` | [fmt/1546](https://pronom.nationalarchives.gov.uk/fmt/1546), [Antic, July 1988](https://www.atarimagazines.com/v7n3/daisydot2.php) |

[Daisy-Dot III](../d/daisy-dot-iii-font.md) of 1990 has another format.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 91 characters of variable width |
| [monobit](https://github.com/robhagemans/monobit) | reads the font |
| Daisy-Dot III | the later program still reads these fonts, but doesn't write them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeNlq`
- [Manual of Daisy-Dot III](https://archive.org/stream/daisydotiiii/Daisy%20Dot%20III_djvu.txt), Roy Goldman, part IV: the author's description of the format
- [monobit: `daisydot.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apps/daisydot.py): a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Daisy-Dot III font](../d/daisy-dot-iii-font.md): the later format

## Technical specification

From the author's description, RECOIL and monobit. The first line, `DAISY-DOT NLQ FONT` and `9B`, takes 19 bytes. Then come 91 letters: the ASCII characters 32 to 95, 97 to 122 and 124. Each one has:

| Size | Meaning |
|---|---|
| 1 | width w, 1 to 19 dots |
| w | first pass of the print head |
| w | second pass |
| 1 | `9B` |

A byte is a column of 8 dots, with the top dot in the highest bit. The first pass holds the even rows of the letter, counted from 0, and the second the odd rows, so letters are 16 dots high.

The file has no height and no place for an underline. Daisy-Dot III takes 15 for both, counted from 0. The values 13 and 155 must not occur in the dots.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Antic, July 1988](https://www.atarimagazines.com/v7n3/daisydot2.php) (says that Daisy-Dot came out the year before)
- [recoil: `recoil.fu` line 18484](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18484)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeNlq`
- PRONOM: [fmt/1546](https://pronom.nationalarchives.gov.uk/fmt/1546)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Daisy-Dot NLQ font`
- [Manual of Daisy-Dot III](https://archive.org/stream/daisydotiiii/Daisy%20Dot%20III_djvu.txt)
- [monobit: `daisydot.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apps/daisydot.py)
