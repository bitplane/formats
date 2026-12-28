---
id: scenario-kun-sj1
name: "Scenario-Kun SJ1 picture"
also_known_as: ["SJ1"]
kinds: ["raster"]
extensions: ["sj1"]
mime_types: []
platforms: ["Windows"]
developers: ["Scenario-Kun"]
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

# Scenario-Kun SJ1 picture

A JPEG picture with every byte changed in the same way, from Windows visual novels made with the Scenario-Kun engine.

## How to recognise it

The file starts with the bytes `9A BD 9A 85`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageSJ1.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/ScenarioKun/ImageSJ1.cs): the whole format

## Samples

None recorded yet.

## Original software

Not found. No game with this engine is named by GARbro, and the titles on archive.org gave nothing for the name.

## Related formats

- [Regrips PRG and BRG picture](../r/regrips-prg.md): hides a PNG or BMP in a similar way

## Technical specification

The file has no header of its own. Every byte of a [JPEG](../j/jpeg.md) file is combined with 65 hex by exclusive or. Do the same once more to get the JPEG back.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageSJ1.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/ScenarioKun/ImageSJ1.cs)
