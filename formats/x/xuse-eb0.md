---
id: xuse-eb0
name: "Xuse Eb0"
also_known_as: ["Eb0", "SZ3", "DARC0091"]
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: []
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
needs: ["date", "extension", "developer", "second reader"]
---

# Xuse Eb0

Pictures from the PlayStation 2 game Eien no Aselia: Kono Daichi no Hate de. They have 256 colours, or 4 bits of grey and 4 bits of alpha. They lie packed in containers with the text `DARC0091`. The reader files the game under the name Xuse.

## How to recognise it

A picture begins with `Eb0`, a packed file with `SZ3`, the container with `DARC0091`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/xuse.gd) (GDScript) | unpacks the container and converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `xuse.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/xuse.gd)

## Samples

None recorded yet.

## Original software

The game itself.

## Related formats

- [Xuse 4AG obfuscated PNG](../x/xuse-4ag-png.md): a picture container that carries the same company's name

## Technical specification

**Picture.** Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `Eb0` |
| 4 | 2 | kind: 1 has a palette, 3 has grey and alpha |
| 6 | 2 | bits for each pixel |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 4 | where the data starts |

The data of kind 1 is a palette of 256 times red, green, blue and alpha in plain order, then one byte for each pixel. An alpha of 128 is solid. In kind 3 each pixel is one byte: grey in the upper half, alpha in the lower half, both from 0 to 15.

**Packing.** `SZ3`, then with the high byte first the unpacked size at 4, the packed size with the head at 8, and the start of the data at 12. The window has 4,096 bytes filled with zeroes, and writing starts at 0xFEE. A flag byte, **highest** bit first, says for eight items whether each is a plain byte (1) or a copy (0). A copy has two bytes: the low 8 bits of the place in the window; then in the upper half the high 4 bits of the place, and in the lower half the length less 3.

**`DARC0091` container.** Numbers have the low byte first. The number of files is at 12. The entries start at 16: start and size, 4 bytes each.

## Open questions and notes

- The container also holds normal Windows bitmaps.
- No other reader was found under this name in GARbro or Verviewer.
- Still to find: proof of the maker

## Sources

- Date: no source
- [PS2 Visual Novel Tool, `xuse.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/xuse.gd)
