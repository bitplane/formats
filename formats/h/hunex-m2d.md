---
id: hunex-m2d
name: "huneX M2D and MGrp"
also_known_as: ["M2D", "MGrp", "LPKT", "EGA_PACK"]
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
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

# huneX M2D and MGrp

Pictures from two PlayStation 2 games: `M2D` in Izumo 2: Takeki Tsurugi no Senki and `MGrp` in Izayoi Renka: Kamifurusato. The reader files the games under the name huneX. Both use the same packing.

## How to recognise it

After unpacking, the picture begins with `M2D` or `MGrp`. The bundles begin with `LPKT` or `EGA_PACK`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/huneX.gd) (GDScript) | unpacks the containers and converts the pictures |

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

Numbers have the low byte first.

**`M2D`.** The parts start at 32, one after another. A part with a width of 0 ends the list.

| Offset in the part | Size | Meaning |
|---|---|---|
| 0x10 | 4 | width |
| 0x14 | 4 | height |
| 0x20 | 1,024 | palette |
| 0x420 | | pixels, one byte each |

The reader puts two parts in each row.

**`MGrp`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `MGrp` |
| 0x10 | 4 | where the palette starts |
| 0x18 | 4 | where the pixels start |
| 0x20 | 2 | a quarter of the width |
| 0x22 | 2 | a quarter of the height |

**Pixels and colours.** The pixels of both kinds are in the mixed order that the graphics chip of the PlayStation 2 uses when a picture of 8 bits is sent to it as one of 32 bits. The palette has red, green, blue and alpha for each colour. The entries 8 to 15 and 16 to 23 of every 32 have changed places. An alpha of 128 is solid.

**Bundles.** `LPKT` has the number of files at 4, then the start and the size of each from 8. `EGA_PACK` has the number of files at 8, then only the start of each from 16.

**Packing.** The unpacked size (4 bytes), then a stream of bits, highest bit first. After a 1 follow the 8 bits of a plain byte. After a 0 follow 11 bits for the place in the window and 4 bits for the length less 2. The window has 2,048 bytes. Its first 2,031 bytes are filled with 0x20, and writing starts there.

## Open questions and notes

- The place of the files on the disc of Izumo 2 is in a table inside the program.
- No other reader was found under this name in GARbro or Verviewer.
- Wikipedia lists Izumo: Takeki Tsurugi no Senki among the games of HuneX. For Izayoi Renka the maker rests on the reader alone

## Sources

- Date: no source
- [PS2 Visual Novel Tool, `huneX.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/huneX.gd)
- Maker: [Wikipedia: HuneX](https://en.wikipedia.org/wiki/HuneX)
