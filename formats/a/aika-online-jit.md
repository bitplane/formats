---
id: aika-online-jit
name: "Aika Online texture (JIT)"
also_known_as: []
kinds: ["texture"]
extensions: ["jit"]
mime_types: []
platforms: ["Windows"]
developers: ["Joy Impact", "HanbitSoft"]
first_released: "<=2009"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Aika Online texture (JIT)

Textures of the online game Aika. Most have a short head and then pixels in one of the usual packed kinds. Some files hold a whole DDS or TGA picture instead.

## How to recognise it

The letters `JT31`, `JT33`, `JT35` or `JT20`. The reader looks for them anywhere in the file, not only at the start.

## Versions and variants

| Letters | Pixels |
|---|---|
| `JT31` | DXT1 |
| `JT33` | DXT3 |
| `JT35` | DXT5 |
| `JT20` | 256 colours with a palette |
| `DDS ` | a whole DDS file |
| none | a whole TGA file |

## What opens it

| Program | What it does |
|---|---|
| [AikaOptimizer](https://github.com/diegobfr07/AikaOptimizer) | takes the texture out as DDS or TGA |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- AikaOptimizer, [`textura.py`](https://github.com/diegobfr07/AikaOptimizer/blob/e0095c2d0741ceae31db75bcf06d413a344e14ea/textura.py): the only reader opened

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the game. The site of its publisher refuses automated readers.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md), [TGA](../t/tga.md): the files that can sit inside

## Technical specification

Numbers have the low byte first. Places count from the first of the four letters.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | letters |
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | | pixels, or the palette of `JT20` |

- **DXT:** blocks of 4x4 pixels, with width and height rounded up to whole blocks. Only one picture is read, no smaller copies.
- **`JT20`:** a palette of 256 × 4 bytes, blue, green, red and opacity, then one byte for each pixel, with the top row first.

For a TGA file the reader tries each place in the first 8 KB until one makes sense.

## Open questions and notes

- This page rests on one reader. A code search on GitHub in December 2026 showed no other among its first results. The order of the colours and of the rows in `JT20` follows from what it writes into a TGA file.

## Sources

- Date: [Wikipedia: AIKA Online](https://en.wikipedia.org/wiki/AIKA_Online), also the makers
- [`textura.py`](https://github.com/diegobfr07/AikaOptimizer/blob/e0095c2d0741ceae31db75bcf06d413a344e14ea/textura.py)
