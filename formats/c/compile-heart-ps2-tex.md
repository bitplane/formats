---
id: compile-heart-ps2-tex
name: "Compile Heart TEX (PlayStation 2)"
also_known_as: ["LZR", "ABG", "BST"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["tex", "tm2", "abg", "bst", "pac"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Compile Heart"]
first_released: "<=2009"
date_basis: "sourced limit: [Wikipedia, Hell Girl](https://en.wikipedia.org/wiki/Hell_Girl): the PlayStation 2 game by Compile Heart came out in September 2009"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["exact date", "a second reader", "16 and 32 bits"]
---

# Compile Heart TEX (PlayStation 2)

Small pictures with a palette from two PlayStation 2 games, Rosario to Vampire Capu 2 and Jigoku Shoujo Mioyosuga. Some have the ending `.tm2`, but aren't TIM2 files. They lie in bundles, which can be packed.

## How to recognise it

No signature for the picture: it begins with a small number, 1 for 8 bits. Packed files begin with `LZR`. A real TIM2 file begins with `TIM2`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/compileHeart.gd) (GDScript) | unpacks the bundles and converts pictures of 8 bits |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `compileHeart.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/compileHeart.gd)

## Samples

None recorded yet.

## Original software

The games themselves.

## Related formats

- [TID texture (Hyperdimension Neptunia)](../c/compile-heart-tid.md): pictures of later games by the same maker
- [TIM2](../t/tim2.md): the format that the ending `.tm2` normally stands for

## Technical specification

Numbers have the low byte first.

**Picture**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 1: 8 bits; 2: 16 bits; 3: 32 bits |
| 2 | 2 | width |
| 4 | 2 | height |
| 8 | 4 | where the palette starts, counted from offset 16 |
| 16 | | pixels |

The palette goes to the end of the file, with red, green, blue and alpha for each colour. The entries 8 to 15 and 16 to 23 of every 32 have changed places. An alpha of 128 is solid.

**Bundle** (`.pac`, `.abg`, `.bst`). The number of files is at offset 2 (2 bytes). From offset 16 on each file has 32 bytes: size at 4, start at 12, name from 16. A `.pac` can hold packed files, among them `.abg` and `.bst` bundles.

**Packing**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `LZR` |
| 4 | 4 | length of the control part in bits |
| 12 | 4 | unpacked size |
| 16 | | control part, filled up to whole bytes, then the data part |

The control part has codes of two bits, the highest bits of each byte first. What a code needs is taken from the data part.

| Code | Meaning |
|---|---|
| 0 | one plain byte |
| 1 | a byte `n`, then `n` plain bytes |
| 2 | a byte `n`, then a byte that is written `n` times |
| 3 | two bytes: 12 bits distance, then 4 bits length; the distance counts back from the place that is written next |

## Open questions and notes

- The reader names 16 and 32 bits but doesn't convert them.
- No other reader was found under this name in GARbro or Verviewer.

## Sources

- [PS2 Visual Novel Tool, `compileHeart.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/compileHeart.gd)
