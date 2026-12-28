---
id: datam-polystar-image2
name: "Datam Polystar [image2]"
also_known_as: ["PSI", "P16"]
kinds: ["raster"]
extensions: ["ps2", "psi", "p16"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Datam Polystar"]
first_released: "<=2005"
date_basis: "sourced limit: the year of North Wind"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification", "second reader"]
---

# Datam Polystar [image2]

Pictures that begin with the text `[image2]`, from PlayStation 2 visual novels such as Hurrah! Sailor, Soshite Kono Sora ni Kirameku Kimi no Uta, Double Reaction! Plus, Private Nurse: Maria, North Wind and Pure Pure. The reader files the games under the name Datam Polystar.

## How to recognise it

Begins with `[image2]`, 8 bytes. Files with the endings `.psi` and `.p16` have no signature.

## Versions and variants

- Files with 32 bits for each pixel and a short head.
- `.ps2` files of some games (North Wind, Pure Pure, Double Reaction, both Soshite Kono Sora) with a longer head and a choice of 8, 16 or 32 bits.
- `.psi` and `.p16`: a different head.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/datamPolystar.gd) (GDScript) | converts all of them, without alpha |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `datamPolystar.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/datamPolystar.gd)

## Samples

None recorded yet.

## Original software

The games themselves.

## Related formats

- [TIM2](../t/tim2.md): Sony's own picture format for the console

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `[image2]` |
| 8 | 2 | width |
| 12 | 2 | height |
| 16 | | pixels: red, green, blue, alpha |

In the `.ps2` files named above offset 16 holds the kind of pixel (4 bytes), and the data starts at 32:

| Kind | Pixels |
|---|---|
| 2 | a palette of 256 colours with 4 bytes each, then one byte for each pixel |
| 3 | 16 bits: 5 bits each for red, green, blue |
| others | red, green, blue, alpha |

The palette is in plain order.

`.psi` and `.p16`: width at offset 0, height at 2 and the bits for each pixel at 4, 2 bytes each. The data starts at 0x800.

## Open questions and notes

- The maker given here is that of North Wind. The makers of the other games were not looked up.
- No other reader was found under this name in GARbro or Verviewer.
- Still to find: ending of the plain files

## Sources

- Date: [Game Encyclopedias: PlayStation 2, N to R](https://archive.org/details/game-encyclopedias-daddarulekonge), file `PS2/ps2-v4_N-R.pdf`: North Wind, 28 April 2005, made and published by Datam Polystar
- [PS2 Visual Novel Tool, `datamPolystar.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/datamPolystar.gd)
