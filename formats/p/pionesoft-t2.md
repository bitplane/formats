---
id: pionesoft-t2
name: "PioneSoft T2"
also_known_as: ["T2", "SAF0"]
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["PlayStation 2"]
developers: ["PioneSoft"]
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
needs: ["date", "extension", "specification", "second reader"]
---

# PioneSoft T2

Pictures of PlayStation 2 visual novels, such as Angel Wish, Jewels Ocean, Mutsuboshi Kirari, Orange Pocket: Root and Patisserie na Nyanko. The reader files the games under the name PioneSoft. The pictures lie in containers that begin with `SAF0`.

## How to recognise it

A picture begins with `T2`, a container with `SAF0`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/pioneSoft.gd) (GDScript) | unpacks the container and converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `pioneSoft.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/pioneSoft.gd)

## Samples

None recorded yet.

## Original software

The games themselves.

## Related formats

- [TIM2](../t/tim2.md): Sony's own picture format for the console

## Technical specification

Numbers have the low byte first.

**Picture**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `T2` |
| 2 | 1 | bit 0: there is a palette; bit 1: it has 256 colours, else 16 |
| 3 | 1 | kind: 0x13 is one byte for each pixel, 0x14 is 4 bits, 2 is 16 bits |
| 12 | 2 | width, in the low 12 bits |
| 14 | 2 | height, in the low 12 bits |
| 16 | | palette, then the pixels |

The width is rounded up to a multiple of 8 for one byte, 16 for 4 bits and 4 for 16 bits. With 4 bits the left pixel is in the low half of the byte. The palette has red, green, blue and alpha for each colour. In one of 256 colours the entries 8 to 15 and 16 to 23 of every 32 have changed places. An alpha of 128 is solid.

**`SAF0` container.** The kind is at 4, the number of entries at 12. The entries start at 16. They take 32 bytes in kind 1 and 48 bytes in kind 2: a number that isn't known, start, size, unpacked size, name. If the two sizes differ, the file is packed with zlib.

## Open questions and notes

- The reader shows also the pixels of 16 bits by way of a palette. So it isn't clear how they are meant.
- No other reader was found under this name in GARbro or Verviewer.
- Still to find: proof of the maker

## Sources

- Date: no source
- [PS2 Visual Novel Tool, `pioneSoft.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/pioneSoft.gd)
- Developer: the reader, and [Wikipedia: Orange Pocket](https://ja.wikipedia.org/wiki/Orange_Pocket) (Japanese), which names PioneSoft as publisher of the PlayStation 2 version
