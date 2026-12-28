---
id: hunex-1tex
name: "huneX 1tex"
also_known_as: ["1tex", "1bin", "GPL"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["PlayStation 2"]
developers: ["HuneX"]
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

# huneX 1tex

Pictures of PlayStation 2 visual novels, such as Princess Holiday, Tsuki wa Higashi ni Hi wa Nishi ni, Koi suru Otome to Shugo no Tate and Otome wa Boku ni Koishiteru. Each picture is packed as a whole. The reader files the games under the name huneX.

## How to recognise it

A packed picture begins with `1tex`. Other packed files begin with `1bin` or `1BIN`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/huneX.gd) (GDScript) | unpacks the files and converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `huneX.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/huneX.gd)

## Samples

None recorded yet.

## Original software

The games themselves.

## Related formats

- [huneX HEP](../h/hunex-hep.md): another picture that the reader files under huneX

## Technical specification

**Packing.** The four letters, then the unpacked size (4 bytes, high byte first), then the data from 8. A control byte is taken as a number with a sign:

| Control byte | Meaning |
|---|---|
| 0 | end |
| 1 to 127 | this many plain bytes follow |
| −1 to −128 | copy 2 less this number of bytes (3 to 130); the next byte is the distance back less 1 |

**Unpacked picture.** Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 2 | 2 | width |
| 4 | 2 | height |
| 6 | 2 | bits for each pixel: 8 or 4 |
| 12 | 4 | size of the pixels, in units of 256 bytes |
| 32 | | pixels |

A second head of 32 bytes follows the pixels, with the size of the palette, in units of 256 bytes, at offset 12. Then comes the palette: red, green, blue and alpha for each colour. With 4 bits the left pixel is in the low half of the byte. In a palette of 256 colours the entries 8 to 15 and 16 to 23 of every 32 have changed places. An alpha of 128 is solid.

## Open questions and notes

- Three files in Koi suru Otome to Shugo no Tate hold several pictures: the number of pictures, then the start and the size of each.
- The place of the files on the disc is in a table inside the program.
- No other reader was found under this name in GARbro or Verviewer.
- Wikipedia lists Tsuki wa Higashi ni Hi wa Nishi ni among the games of HuneX. For the other games the maker rests on the reader alone

## Sources

- Date: no source
- [PS2 Visual Novel Tool, `huneX.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/huneX.gd)
- Maker: [Wikipedia: HuneX](https://en.wikipedia.org/wiki/HuneX)
