---
id: prism-ark-tex
name: "Prism Ark TEX"
also_known_as: ["TEX"]
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["tex"]
mime_types: []
platforms: ["PlayStation 2"]
developers: []
first_released: "<=2008"
date_basis: "sourced limit: [Wikipedia, Prism Ark](https://en.wikipedia.org/wiki/Prism_Ark): the PlayStation 2 game came out in January 2008"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["exact date", "maker", "a second reader"]
---

# Prism Ark TEX

Pictures from the PlayStation 2 game Prism Ark: Awake, with a palette or in full colour. They lie in a container without a signature.

## How to recognise it

A picture begins with `TEX` and a zero byte. That is too short to be sure of.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/prismArk.gd) (GDScript) | unpacks the container and converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `prismArk.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/prismArk.gd)

## Samples

None recorded yet.

## Original software

The game itself.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Picture**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `TEX` and a zero byte |
| 8 | 4 | bits for each pixel: 8 or 32 |
| 0x2C | 4 | width |
| 0x30 | 4 | height |
| 0x80 | | palette (only with 8 bits), then the pixels |

The palette has 256 times red, green, blue and alpha. The entries 8 to 15 and 16 to 23 of every 32 have changed places. An alpha of 128 is solid. Pixels of 32 bits are red, green, blue, alpha.

**Container.** The number at 8, plus 32, is the place of the list of files. The number of files is 8 bytes before the list. Each entry has the start and the size of a file, 4 bytes each.

## Open questions and notes

- The game has more kinds of files, with the letters PAG, PXG and ZZZ. The reader only saves them.
- No other reader was found under this name in GARbro or Verviewer.

## Sources

- [PS2 Visual Novel Tool, `prismArk.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/prismArk.gd)
