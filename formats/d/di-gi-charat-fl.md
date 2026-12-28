---
id: di-gi-charat-fl
name: "Di Gi Charat Fantasy FL"
also_known_as: ["PAKFILE", "Lzs3"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["PlayStation 2"]
developers: ["M2"]
first_released: "<=2003"
date_basis: "sourced limit: the year of the game"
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

# Di Gi Charat Fantasy FL

Pictures from the PlayStation 2 game Di Gi Charat Fantasy: Excellent. A picture is cut into parts, and each part is a small texture with the heads `GBIX` and `PVRT` known from the Dreamcast.

## How to recognise it

Begins with `FL`. The container begins with `PAKFILE`, packed files in it with `Lzs3`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/diGiCharat.gd) (GDScript) | unpacks the container and puts the pictures together; it calls the way for one file (`FACE`) not correct |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `diGiCharat.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/diGiCharat.gd), and [`comFuncs.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/comFuncs.gd) for the packing

## Samples

None recorded yet.

## Original software

- Di Gi Charat Fantasy Excellent, 2003, PlayStation 2. No copy of the disc was found among the items of the Internet Archive, searched by title
- [Di Gi Charat Fantasy](https://archive.org/details/di-gi-charat-fantasy), Broccoli, 2001, the earlier game for Windows. Whether it has such pictures is not known

## Related formats

- [HTEX texture (Sakura Wars: So Long, My Love)](../s/sega-htex.md): other PlayStation 2 textures with `GBIX` and `PVRT` heads

## Technical specification

In the picture numbers have the low byte first, in the container the high byte first.

**Picture**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `FL` |
| 4 | 4 | number of parts |
| 8 | 4 | size of the file |
| 0x18 | 2 | arrangement: 0x10 or 0x20 |
| 0x1C | 4 | where the first part starts |

If no part starts at that place, the first part is empty: then the arrangement is at 0x28 and the start of the next part at 0x2C.

**Part.** An optional `GBIX` head of 16 bytes, then:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PVRT` |
| 6 | 2 | kind of pixel |
| 12 | 2 | width |
| 14 | 2 | height |
| 16 | | pixels |

| Kind | Pixels |
|---|---|
| 2 | two bytes, which the reader shows as grey and alpha |
| 4 | red, green, blue, alpha |
| others | red, green, blue |

The next part follows right after the pixels.

**Arrangement.** Parts come in pairs. With 0x10 the first of a pair is above the second, and the next pair is to the right of it; the last part is cut into two halves, which make the last pair. With 0x20 the pairs are laid in another way, and the last two parts are both cut and stacked to make a column at the right.

**Container.** `PAKFILE` and the number of files (at offset 8). From offset 16 on each file has 64 bytes: name (56), start in units of 2,048 bytes (4), size (4).

**Packing.** `Lzs3`, the unpacked size at offset 4 (low byte first), data from offset 12. It is LZSS with a window of 4,096 bytes filled with zeroes, writing starts at 0xFEE. A flag byte, lowest bit first, says for eight items whether each is a plain byte (1) or a copy (0). A copy has two bytes: the low 8 bits of the place in the window; then in the upper half the high 4 bits of the place, and in the lower half the length less 3. Files with `Lzs1` exist too; the reader only saves them.

## Open questions and notes

- Kind 2 has 16 bits for each pixel. The reader's grey and alpha may only be a stand-in for a colour format that its author didn't know.
- No other reader was found under this name in GARbro or Verviewer.
- Still to find: order of the parts

## Sources

- Date: [PSX Data Center: Digi Charat Fantasy Excellent](https://psxdatacenter.com/psx2/games2/SLPM-65395.html), 20 November 2003, published by Broccoli. Also the maker
- [PS2 Visual Novel Tool, `diGiCharat.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/diGiCharat.gd)
- [`comFuncs.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/comFuncs.gd)
