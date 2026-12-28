---
id: black-jack-htd
name: "Black Jack HTD"
also_known_as: ["PACK"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["PlayStation 2"]
developers: ["SystemSoft Alpha"]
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
needs: ["date", "extension", "second reader"]
---

# Black Jack HTD

Pictures of PlayStation 2 visual novels: Izumo Zero: Yokohama Ayakashi Emaki, Shoujo Mahou Gaku Littlewitch Romanesque, Moe Moe 2-Ji Taisen 2 and Moe Moe 2-Ji Taisen Deluxe. The reader files the games under the name Black Jack. The pictures lie in a container with the text `PACK`.

## How to recognise it

A picture begins with `HTD`. The container begins with `PACK`, packed files in it with `LZSS`.

## Versions and variants

The entries of the container start at offset 12 in the two games of Moe Moe 2-Ji Taisen, and at offset 8 in the others.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/blackJack.gd) (GDScript) | unpacks the container and converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `blackJack.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/blackJack.gd), and [`comFuncs.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/comFuncs.gd) for the packing

## Samples

None recorded yet.

## Original software

The games themselves.

## Related formats

- [huneX HEP](../h/hunex-hep.md): pictures in another container that begins with `PACK`, also with `LZSS` blocks

## Technical specification

Numbers have the low byte first.

**Picture**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `HTD` |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 4 | where the palette starts, counted from offset 20 |
| 16 | 4 | size of the palette in bytes |
| 20 | | pixels |

| Size of the palette | Pixels |
|---|---|
| 1,024 | one byte each |
| 64 | 4 bits each, left pixel in the low half of the byte |
| 0 | red, green, blue, alpha |

The palette has red, green, blue and alpha for each colour, in plain order. An alpha of 128 is solid, also in pictures without a palette.

**Container.** `PACK`, the number of files (4 bytes), then entries of 144 bytes: two numbers that the reader takes for hash values, the start of the file, its size, and its name in Shift JIS.

**Packing.** `LZSS`, the unpacked size (4 bytes), then the data: a window of 4,096 bytes filled with zeroes, writing starts at 0xFF0. A flag byte, lowest bit first, says for eight items whether each is a plain byte (1) or a copy (0). A copy has two bytes: the low 8 bits of the place in the window; then in the upper half the high 4 bits of the place, and in the lower half the length less 3.

## Open questions and notes

- The maker given here is that of Moe Moe 2-Ji Taisen Deluxe. The makers of the other games were not found.
- No other reader was found under this name in GARbro or Verviewer.

## Sources

- Date: no source
- [PS2 Visual Novel Tool, `blackJack.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/blackJack.gd)
- [`comFuncs.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/comFuncs.gd)
- [Game Watch, 4 April 2008](https://game.watch.impress.co.jp/docs/20080404/moe.htm), in Japanese: Moe Moe 2-Ji Taisen Deluxe by SystemSoft Alpha
