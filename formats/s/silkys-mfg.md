---
id: silkys-mfg
name: "Silky's MFG"
also_known_as: ["MFG", "MFGA", "MFGC"]
kinds: ["raster"]
extensions: []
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

# Silky's MFG

Plain pictures with 24 or 32 bits a pixel from visual novels by the Japanese maker Silky's. They lie in archives without an ending of their own.

## How to recognise it

Starts with `MFG_`, `MFGA` or `MFGC`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all three kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMFG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Silky/ImageMFG.cs): the header and the pixels. A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

GARbro's [list of games](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/docs/supported.html) gives one game for this format, Jokei Kazoku (女系家族). It was not found at archive.org, searched by its title; only a later game of the series is there, which has another engine by the same list. The web archive has nothing of silkys.co.jp but its file for robots.

## Related formats

- [Silky's ZIT](../s/silkys-zit.md) and [Silky's IGF (ZEUS)](../s/silkys-igf.md): other formats of this maker

## Technical specification

Numbers are little-endian, 4 bytes each.

| Offset | Meaning |
|---|---|
| 0 | signature |
| 4 | size of the pixels: length of a row x height |
| 8 | width |
| 12 | height |
| 16 | length of a row in bytes |
| 20 | `MFG_`: pixels; the others: a list first |

In `MFGA` and `MFGC` there is a list before the pixels. For each row it has a number and then 8 bytes for each unit of that number. GARbro skips it, and its meaning isn't known.

The bits a pixel aren't in the header. They follow from the length of a row. A pixel is blue, green, red and, with 32 bits, alpha. The top row comes first.

## Open questions and notes

- GARbro gives the ending `.mfp`, but says in the source that it made it up.

## Sources

- Date: no source
- [GARbro, `ImageMFG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Silky/ImageMFG.cs)
