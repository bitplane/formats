---
id: alpha-unit-nbp
name: "Alpha Unit NBP"
also_known_as: ["MLH", "NFP"]
kinds: ["game graphics, sprite or bitmap font", "catalogue or container"]
extensions: ["nbp", "mlh", "nfp"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Alpha Unit"]
first_released: "<=2005"
date_basis: "sourced limit: [Wikipedia, Strawberry 100%](https://en.wikipedia.org/wiki/Strawberry_100%25): the game on the PlayStation 2 by Alpha Unit came out in February 2005"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["exact date", "a second reader"]
---

# Alpha Unit NBP

Pictures of PlayStation 2 visual novels, such as Futakoi, Futakoijima, Ichigo 100% Strawberry Diary and Pia Carrot he Youkoso!! 3: Round Summer. One file can hold several pictures. They lie packed in an `.mlh` file.

## How to recognise it

No signature is known.

## Versions and variants

There are two layouts of the picture: one in Futakoi, Futakoijima and Ichigo 100%, and another in Pia Carrot 3.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/alphaUnit.gd) (GDScript) | unpacks `.mlh` and `.nfp` files and converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `alphaUnit.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/alphaUnit.gd), and [`comFuncs.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/comFuncs.gd) for the packing

## Samples

None recorded yet.

## Original software

The games themselves.

## Related formats

- [TIM2](../t/tim2.md): Sony's own picture format for the console

## Technical specification

Numbers have the low byte first.

**`.mlh` container**

| Offset | Size | Meaning |
|---|---|---|
| 0x24 | 4 | number of files |
| 0x28 | 4 | where the first entry starts |

| Entry offset | Size | Meaning |
|---|---|---|
| 0 | 16 | name |
| 0x10 | 4 | packed size |
| 0x14 | 4 | unpacked size |
| 0x18 | 4 | where the data starts |
| 0x1C | 4 | where the next entry starts |

If the two sizes differ, the data is 4 bytes and then LZSS: a window of 4,096 bytes filled with zeroes, writing starts at 0xFEE. A flag byte, lowest bit first, says for eight items whether each is a plain byte (1) or a copy (0). A copy has two bytes: the low 8 bits of the place in the window; then in the upper half the high 4 bits of the place, and in the lower half the length less 3.

**Picture, first layout**

| Offset | Size | Meaning |
|---|---|---|
| 0x18 | 4 | where the next picture starts, counted from this one; 0 for the last |
| 0x1C | 1 | bits for each pixel: 8, 24 or 32 |
| 0x24 | 4 | 0 if there is no palette |
| 0x28 | 4 | size of this picture; its name follows after that many bytes |
| 0x50 | 4 | where the pixels start |
| 0x5C | 2 | width |
| 0x5E | 2 | height |

The palette of 256 colours is the last 1,024 bytes of the picture. A picture of 8 bits without a palette uses that of the first picture in the file.

**Picture, second layout**

| Offset | Size | Meaning |
|---|---|---|
| 0x14 | 4 | where the palette starts |
| 0x18 | 1 | number of parts |
| 0x20 | 4 | 1: the parts stand side by side; 2: one below the other |
| 0x30 | 2 | full width |
| 0x32 | 2 | full height |
| 0x34 | 4 | where the list of parts starts |
| 0x38 | 1 | bits for each pixel: 4, 8, 24 or 32 |

A part takes 16 bytes in the list: start (4), size (4), not known (4), width (2), height (2).

The palette has a head of 16 bytes, with the number of bytes for each colour at offset 3, then the colours. With 8 bits the reader takes them as 16-bit colours of 5 bits for each part.

**Colours.** Pixels of 24 and 32 bits are red, green, blue and alpha. Palettes for 256 colours are in the order of the PlayStation 2: the entries 8 to 15 and 16 to 23 of every 32 have changed places. An alpha of 128 is solid.

**`.nfp` container.** The number of files is at 0x34. The entries start at 0x800 and take 32 bytes: name (12), start (at 0x18), size (at 0x1C).

## Open questions and notes

- The reader shows 4-bit pictures only as grey. So it isn't sure what their palette looks like.
- It treats pictures of 24 bits whose name starts with `PF` as grey with one byte for each pixel. The reason isn't given.
- No other reader was found under this name in GARbro or Verviewer.

## Sources

- [PS2 Visual Novel Tool, `alphaUnit.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/alphaUnit.gd)
- [`comFuncs.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/comFuncs.gd)
