---
id: thunderstone-cmp
name: "Thunderstone CMP"
also_known_as: ["CMP", "G2D", "NOAH"]
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["cmp", "bmp", "g2d"]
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
needs: ["date", "developer", "second reader"]
---

# Thunderstone CMP

Packed Windows bitmaps from the PlayStation 2 games Fushigi no Umi no Nadia: Inherit the Blue Water, Fushigi no Umi no Nadia: Dennou Battle and Seikai no Senki. They lie in a container that begins with `NOAH`. The reader files the games under the name Thunderstone Japan.

## How to recognise it

The container begins with `NOAH`. A packed picture has no signature; its first byte is small.

## Versions and variants

A `.g2d` file holds several packed pictures.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/thunderstoneJapan.gd) (GDScript) | unpacks the container and writes bitmaps |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `thunderstoneJapan.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/thunderstoneJapan.gd)

## Samples

None recorded yet.

## Original software

The games themselves.

## Related formats

- [BMP](../b/bmp.md): the format inside

## Technical specification

**Packed picture.** The first byte is the mode. The unpacked size is at 4, with the high byte first. The data starts at 8. A flag byte, highest bit first, says for eight items whether each is a plain byte (1) or a copy (0). A copy is a number of 2 bytes, high byte first. Its low bits are the distance back, its high bits the length:

| Mode | Bits for the distance | Added to the length |
|---|---|---|
| 0 | 12 | 3 |
| 1 | 11 | 3 |
| 2 | 10 | 3 |
| 3 | 9 | 3 |
| 4 | 6 | 3 |
| 5 | 5 | 3 |
| 8 | 6 | 2 |
| 9 | 5 | 2 |
| 12 | 8 | 4 |
| 13 | 7 | 4 |

What lies before the start of the data counts as zero. The result is a Windows bitmap.

**`.g2d`.** The number of pictures is at 8, their places from 16 on, 4 bytes each, low byte first. 4 bytes come before the first packed picture and 36 bytes before each of the others.

**`NOAH` container.** Numbers have the low byte first. The start of the data is at 0x10, the number of files at 0x18, the place of the list at 0x30, that of the names at 0x50. An entry takes 24 bytes: start (at 0, counted from the start of the data), size (at 8), place of the name (at 16).

## Open questions and notes

- The table of modes comes from the program of the game by way of the reader. It isn't known which modes the pictures use.
- Some files with these endings aren't packed and begin with `BM`.
- No other reader was found under this name in GARbro or Verviewer.
- Still to find: proof of the maker

## Sources

- Date: no source
- [PS2 Visual Novel Tool, `thunderstoneJapan.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/thunderstoneJapan.gd)
