---
id: regrips-prg
name: "Regrips PRG and BRG picture"
also_known_as: ["PRG", "BRG"]
kinds: ["raster"]
extensions: ["prg", "brg"]
mime_types: []
platforms: ["Windows"]
developers: ["Regrips"]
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

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Scenario-Kun SJ1 picture](../s/scenario-kun-sj1.md): hides a JPEG in a similar way

## Technical specification

The file has no header of its own. Every byte of the inner picture is combined with FF hex by exclusive or, from the first to the last. Do the same once more to get the PNG or BMP file back.

## Open questions and notes

- The sounds of the same games are hidden in the same way and have the ending `.wrg` ([source](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Regrips/AudioWRG.cs)).
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImagePRG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Regrips/ImagePRG.cs)
