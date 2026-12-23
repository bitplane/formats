---
id: uk2-engine-image
name: "UK2 engine image"
also_known_as: ["PDT/5"]
kinds: ["raster"]
extensions: ["pdt", "anm"]
mime_types: []
platforms: []
developers: ["AyPio"]
first_released: "<=1996"
date_basis: "sourced; GARbro names a game of July 1996"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["uk2EngineImage"]
opened_by: "open tool"
status: researched
needs: ["versions", "documentation"]
---

# UK2 engine image

Pictures with 16 colours from Japanese games by AyPio. GARbro names Chuushaki, from July 1996, as one of them.

## How to recognise it

The first byte is `35`, the digit 5. The extensions are `.pdt` and `.anm`.

Names other tools give it: `image:AyPio.Pdt5Format`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GARbro (C#) | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

- [dexvert samples: uk2EngineImage](https://sembiance.com/fileFormatSamples/image/uk2EngineImage/)

## Original software

None recorded yet.

## Related formats

- [RealLive PDT](../r/reallive-pdt-g00.md): a different format with the same extension

## Technical specification

From GARbro's source. Numbers are little-endian.

| Byte | Size | Meaning |
|---|---|---|
| 0 | 1 | `35` |
| 1 | 32 | 16 colours, with 4 bits each for green, red and blue |
| 33 | 8 | left, top, right and bottom; left and right count in steps of 8 pixels |
| 41 | | packed pixels |

The pixels are read bit by bit. A pixel can be new, repeat the last one, or repeat a pair.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://github.com/morkt/GARbro/blob/master/Legacy/AyPio/ImagePDT5.cs>
