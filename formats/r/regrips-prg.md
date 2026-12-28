---
id: regrips-prg
name: "Regrips PRG and BRG picture"
also_known_as: ["PRG", "BRG"]
kinds: ["raster"]
extensions: ["prg", "brg"]
mime_types: []
platforms: ["Windows"]
developers: ["Regrips"]
first_released: "<=2002"
date_basis: "sourced limit: the year of a game that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# Regrips PRG and BRG picture

A PNG or BMP picture with every bit turned over, from Windows visual novels of Regrips.

## How to recognise it

A PRG file starts with the bytes `76 AF B1 B8`, a BRG file with `BD B2`.

## Versions and variants

| Ending | Picture inside |
|---|---|
| `.prg` | [PNG](../p/png.md) |
| `.brg` | [BMP](../b/bmp.md) |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePRG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Regrips/ImagePRG.cs): both kinds

## Samples

The [files of the game ひまわり](https://archive.org/details/20260923_20260923_1247) are listed one by one on the Internet Archive: 40 `.prg` files in the folder `hdat_a`, such as `tan_01.prg`, and `.brg` files, such as `cursor0.brg`.

## Original software

- [ひまわり](https://archive.org/details/himawari_202609) (Himawari; Windows, CD, 2002), a game for adults
- [its last patch](https://archive.org/details/himawari_regrips_20260927_20260927_0557), October 2002

## Related formats

- [Scenario-Kun SJ1 picture](../s/scenario-kun-sj1.md): hides a JPEG in a similar way

## Technical specification

The file has no header of its own. Every byte of the inner picture is combined with FF hex by exclusive or, from the first to the last. Do the same once more to get the PNG or BMP file back.

## Open questions and notes

- The sounds of the same games are hidden in the same way and have the ending `.wrg` ([source](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Regrips/AudioWRG.cs)).
- A search of public code found only ports of this reader.

## Sources

- Date: [ひまわり](https://archive.org/details/20260923_20260923_1247), 30 August 2002
- [GARbro, `ImagePRG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Regrips/ImagePRG.cs)
