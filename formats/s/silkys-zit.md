---
id: silkys-zit
name: "Silky's ZIT"
also_known_as: ["ZIT", "ZT"]
kinds: ["raster"]
extensions: ["zit"]
mime_types: []
platforms: ["Windows"]
developers: ["Silky's"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Silky's ZIT

Pictures from visual novels by the Japanese maker Silky's, with a palette, with 24 bits or with 32 bits a pixel. In the first two kinds one shade of green stands for clear.

## How to recognise it

Starts with `ZT`. The next two bytes are the type.

## Versions and variants

| Type (hex, as in the file) | Pixels |
|---|---|
| `03 18` | 24 bits |
| `84 20` | 32 bits |
| `03 88` | 8 bits with a palette |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all three kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageZIT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Silky/ImageZIT.cs): header and pixels. A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

GARbro's [list of games](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/docs/supported.html) gives one game for this format, Sweet ~Hanjuku na Tenshi-tachi~. It was not found at archive.org, searched by its title. The web archive has nothing of silkys.co.jp but its file for robots.

## Related formats

- [Silky's MFG](../s/silkys-mfg.md) and [Silky's IGF (ZEUS)](../s/silkys-igf.md): other formats of this maker

## Technical specification

Numbers are little-endian, 2 bytes each.

| Offset | Meaning |
|---|---|
| 0 | `ZT` |
| 2 | type |
| 4 | number of colours in the palette |
| 6 | not known |
| 8 | width |
| 10 | height |
| 12 | not known, 4 bytes |
| 16 | palette, if there is one, then the pixels |

Colours and pixels are blue, green, red. A pixel of 32 bits has alpha as its last byte. The top row comes first, and nothing is packed. In the kinds with 8 and 24 bits, pure green (blue 0, green 255, red 0) is clear.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageZIT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Silky/ImageZIT.cs)
