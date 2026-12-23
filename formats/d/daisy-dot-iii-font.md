---
id: daisy-dot-iii-font
name: "Daisy-Dot III font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["nlq"]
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
opened_by: "closed program only"
status: researched
needs: ["samples", "original software", "documentation", "specification", "reverse engineering"]
---

# Daisy-Dot III font

Letters for Daisy-Dot III, a program by Roy Goldman that printed text in good quality on dot-matrix printers from an Atari 8-bit computer. The format is newer than the one of [Daisy-Dot I and II](../a/atari-8-bit-daisy-dot-font.md) and allows larger letters.

## How to recognise it

Begins `33 9B`: the digit `3` and the end-of-line byte of Atari computers. The extension is `.nlq`.

## Versions and variants

Only one is known. PRONOM gives the older fonts a number of their own, [fmt/1546](https://pronom.nationalarchives.gov.uk/fmt/1546).

## What opens it

No open reader was found. RECOIL reads only the older fonts.

| Program | What it does |
|---|---|
| Daisy-Dot III | the original program; its font tools could also change Atari screen fonts into this format |

## Documentation

None found.

- [Antic, April/May 1990](https://www.atarimagazines.com/v9n1/newproducts.php): what was new in the program

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [Daisy-Dot font](../a/atari-8-bit-daisy-dot-font.md): the format of versions I and II

## Technical specification

Letters can have up to 32 × 32 dots, instead of 19 × 16 in the older format (Antic). The layout was not found.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Antic, April/May 1990](https://www.atarimagazines.com/v9n1/newproducts.php)
- [PRONOM fmt/1547](https://pronom.nationalarchives.gov.uk/fmt/1547.xml)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18484) (`DecodeNlq` asks for the older signature)
