---
id: cs-ware-bmz
name: "C's Ware BMZ"
also_known_as: ["FCZ", "PBP", "PBD"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["bmz", "fcz", "pbp", "pbd"]
mime_types: []
platforms: ["PlayStation 2"]
developers: []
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
needs: ["developer", "date", "second reader"]
---

# C's Ware BMZ

Pictures from the PlayStation 2 versions of Desire and EVE burst error. All have 32 bits for each pixel. The reader files the games under the name C's Ware, the maker of the older versions.

## How to recognise it

A `.bmz` file is zlib data. Unpacked it begins with `BMZ`.

## Versions and variants

| Ending | Content |
|---|---|
| `.bmz` | one or more pictures, packed |
| `.fcz` | several named BMZ pictures, each packed for itself |
| `.pbp` | several pictures, not packed |
| `.pbd` | one picture, not packed |

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/c%27sWare.gd) (GDScript) | converts all four |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `c'sWare.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/c%27sWare.gd)

## Samples

None recorded yet.

## Original software

The games themselves.

## Related formats

- [Alfa System BMZ](../a/alfa-system-bmz.md): another PlayStation 2 picture with this ending, built differently

## Technical specification

Pixels are always red, green, blue, alpha, from the top row down.

**BMZ**, unpacked. Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `BMZ` |
| 4 | 4 | number `n` of further pictures after the first |
| 8 | 4 | skipped |
| 12 | 4 each | `n` numbers, skipped |
| 12 + 4n | | the pictures, one after another |

The first picture has a head of 8 bytes: width (2), height (2), size of the pixels (4). The others have a head of 20 bytes, with the width at offset 8, the height at 10 and the size at 16.

**FCZ.** The number of pictures is at offset 4, the high byte first. From offset 8 on each picture has a head of 24 bytes, with a name in the first 8 bytes and the packed size at 0x14. Then follows zlib data with one BMZ. The next head comes right after it.

**PBP.** Numbers have the low byte first. The number of pictures is at offset 4. From offset 8 on each has 8 bytes: width (2), height (2), start of the pixels (4).

**PBD.** The low byte first: width at offset 4, height at 6, pixels from 8.

## Open questions and notes

- The files lie in an AFS container.
- For these pictures the reader leaves alpha as it is, while other PlayStation 2 formats take 128 as solid. Whether that is right here isn't said.
- No other reader was found under this name in GARbro or Verviewer.
- Still to find: maker of the PlayStation 2 versions

## Sources

- Date: [Wikipedia: EVE Burst Error](https://en.wikipedia.org/wiki/EVE_Burst_Error). The PlayStation 2 version came out on 24 July 2003
- [PS2 Visual Novel Tool, `c'sWare.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/c%27sWare.gd)
