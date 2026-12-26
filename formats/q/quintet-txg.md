---
id: quintet-txg
name: "Quintet TXG"
also_known_as: ["TXF"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["txg", "txf"]
mime_types: []
platforms: ["PlayStation 2"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "specification", "second reader"]
---

# Quintet TXG

Pictures from the PlayStation 2 game Kidou Shinsengumi: Moe yo Ken, with palettes of 16 or 256 colours. One file holds several of them. The reader files the game under the name Quintet.

## How to recognise it

No signature is known.

## Versions and variants

Some files, with names such as `BB`, `BC`, `BE` and `RC` and a number, begin with a table before the first picture.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/quintet.gd) (GDScript) | unpacks the container of the game and converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `quintet.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/quintet.gd)

## Samples

None recorded yet.

## Original software

The game itself.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | kind: 1 is one byte for each pixel, 0 or 0x100 is 4 bits |
| 12 | 2 | width |
| 14 | 2 | height |
| 16 | | palette, then the pixels |

The palette has 256 or 16 times red, green, blue and alpha. In one of 256 colours the entries 8 to 15 and 16 to 23 of every 32 have changed places. The next picture follows directly.

If a file starts with a table, its size is the first number times 8, plus 8, rounded up to a multiple of 16.

## Open questions and notes

- For 4 bits the reader steps on by as many bytes as the picture has pixels, twice the size of the data. The reason isn't given.
- It isn't clear from the reader which half of a byte is the left pixel.
- The author of the reader names one file, `BB019.TXG`, that it can't handle.
- No other reader was found under this name in GARbro or Verviewer.
- Still to find: proof of the maker
- Still to find: order of the two pixels in a byte

## Sources

- Date: no source
- [PS2 Visual Novel Tool, `quintet.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/quintet.gd)
