---
id: rozen-maiden-gsl
name: "Rozen Maiden duellwalzer pictures"
also_known_as: ["GSL"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["gsl"]
mime_types: []
platforms: ["PlayStation 2"]
developers: []
first_released: "<=2006"
date_basis: "sourced limit: [Wikipedia, Rozen Maiden](https://en.wikipedia.org/wiki/Rozen_Maiden): Rozen Maiden: Duellwalzer came out on 27 April 2006"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["exact date", "maker of the format", "a second reader"]
---

# Rozen Maiden duellwalzer pictures

Pictures from the PlayStation 2 games Rozen Maiden: duellwalzer and Yo-Jin-Bo: Unmei no Freude. The file is a chain of ready commands for the graphics chip of the console. They bring the parts of the picture and the palette into the video memory.

## How to recognise it

No signature is known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/rozenDuel.gd) (GDScript) | unpacks the containers of the games and converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `rozenDuel.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/rozenDuel.gd)

## Samples

None recorded yet.

## Original software

The games themselves.

## Related formats

- [Artdink TAG](../a/artdink-tag.md): another PlayStation 2 picture made of commands for the graphics chip

## Technical specification

Numbers have the low byte first. The file is a chain of blocks. Each has a head of 112 bytes and then its data.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size of the block after the first 16 bytes, in units of 16 bytes; times 16 and less 96 it is the size of the data |
| 3 | 1 | 0x70: this block is the end of the chain |
| 0x3C | 2 | in the end block: width |
| 0x3E | 2 | in the end block: height |
| 0x70 | | data |

The next block follows directly. From the end block only the width and the height are taken. The block before it holds the palette: 256 times red, green, blue and alpha. All blocks before that one hold the pixels, one byte each. The entries 8 to 15 and 16 to 23 of every 32 have changed places. An alpha of 128 is solid.

## Open questions and notes

- In Rozen Maiden the pictures lie in containers that begin with a table of places. In Yo-Jin-Bo that table is inside the program.
- The ending `.gsl` is the one that the reader gives to the pictures when it unpacks the containers.
- No other reader was found under this name in GARbro or Verviewer.

## Sources

- [PS2 Visual Novel Tool, `rozenDuel.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/rozenDuel.gd)
