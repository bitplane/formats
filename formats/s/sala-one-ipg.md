---
id: sala-one-ipg
name: "SALA ONE IPG"
also_known_as: ["IPG0"]
kinds: ["raster"]
extensions: ["ipg"]
mime_types: []
platforms: ["PlayStation Portable"]
developers: []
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

# SALA ONE IPG

A plain picture with 32 bits a pixel from a PlayStation Portable game. The readers name it after SALA ONE.

## How to recognise it

Starts with `IPG0`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [Verviewer](https://github.com/icey9527/Verviewer) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageIPG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Artemis/ImageIPG.cs)
- [Verviewer, `SALA ONE IPG.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/SALA%20ONE%20IPG.cs): the same layout. Its README says that GPT-5 wrote it in imitation of GARbro.

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the name, titles and full text, without a result.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `IPG0` |
| 4 | 4 | width, little-endian |
| 8 | 4 | height, little-endian |
| 12 | width x height x 4 | pixels: red, green, blue, transparency; top row first |

## Open questions and notes

- GARbro keeps this reader in its folder for the Artemis engine. Whether the format belongs to that engine isn't said.

## Sources

- Date: no source
- [GARbro, `ImageIPG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Artemis/ImageIPG.cs)
- [Verviewer, `SALA ONE IPG.cs`](https://github.com/icey9527/Verviewer/blob/19946ffdfbf590e9447adc985e6341fbd3928df5/Images/SALA%20ONE%20IPG.cs)
