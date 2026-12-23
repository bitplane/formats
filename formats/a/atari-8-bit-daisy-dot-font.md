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
  pronom: ["fmt/1546", "fmt/1547"]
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

Fonts for the first two versions start with the text `DAISY-DOT NLQ FONT` and the byte `9B`, and have the extension `.nlq`. Fonts for Daisy-Dot III start with `33 9B`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| I and II | 1987 | Starts with `DAISY-DOT NLQ FONT` | [fmt/1546](https://pronom.nationalarchives.gov.uk/fmt/1546), [Antic, July 1988](https://www.atarimagazines.com/v7n3/daisydot2.php) |
| III | 1990 | Another format; starts with `33 9B` | [fmt/1547](https://pronom.nationalarchives.gov.uk/fmt/1547), [Antic, April/May 1990](https://www.atarimagazines.com/v9n1/newproducts.php) |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 91 characters of variable width |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeNlq`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source, for versions I and II. After the first line there are 91 letters. Each has its width (1 to 19), two sets of as many bytes, and `9B`. A byte is a column of 8 dots. The first set holds the even rows of the letter and the second the odd rows, so letters are 16 dots high. This suits a printer that goes over each line twice.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Antic, July 1988](https://www.atarimagazines.com/v7n3/daisydot2.php) (says that Daisy-Dot came out the year before)
- [recoil: `recoil.fu` line 18484](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18484)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeNlq`
- PRONOM: [fmt/1546](https://pronom.nationalarchives.gov.uk/fmt/1546), [fmt/1547](https://pronom.nationalarchives.gov.uk/fmt/1547)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Daisy-Dot NLQ font`
