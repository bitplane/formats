---
id: technobrain-ipf
name: "TechnoBrain IPF"
also_known_as: []
kinds: ["raster"]
extensions: ["ipf"]
mime_types: []
platforms: ["Windows"]
developers: ["TechnoBrain"]
first_released: "~1996"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["technoBrainIPF"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# TechnoBrain IPF

A picture format used in games by TechnoBrain. GARbro gives its name as "Inteligent Picture Format".

## How to recognise it

Files start with `RIFF` and have `IPF fmt ` at 8.

## Versions and variants

Pictures can be packed or not, and may have a palette.

## What opens it

| Program | What it does |
|---|---|
| GARbro | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro: `ImageIPF.cs`](https://github.com/morkt/GARbro/blob/master/ArcFormats/TechnoBrain/ImageIPF.cs)

## Samples

- [dexvert samples: technoBrainIPF](https://sembiance.com/fileFormatSamples/image/technoBrainIPF/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Low byte first. The parts are `fmt `, `pal ` and `bmp `. The `bmp ` part has the width, the height, a position and a byte that says whether the pixels are packed. Each pixel has one byte. Packed data has three kinds of command: repeat a byte, copy earlier pixels, or a single pixel stored as its value plus 16. The palette leaves out colours that are not used.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro: `ImageIPF.cs`](https://github.com/morkt/GARbro/blob/master/ArcFormats/TechnoBrain/ImageIPF.cs)
