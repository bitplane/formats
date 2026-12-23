---
id: gmi-image
name: "GMI image"
also_known_as: []
kinds: ["raster"]
extensions: ["img"]
mime_types: []
platforms: []
developers: []
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["gmiImage"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# GMI image

A texture format known from Game Extractor, a program that opens the files of many games. Which game it is from was not found.

## How to recognise it

Extension `.img`. The first 4 bytes are ` GMI`.

## Versions and variants

| Bits | Source |
|---|---|
| 5-6-5, no transparency | Game Extractor |
| 4-4-4-4, with transparency | Game Extractor |

## What opens it

| Program | What it does |
|---|---|
| Game Extractor (Java) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: gmiImage](https://sembiance.com/fileFormatSamples/image/gmiImage/)

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

From Game Extractor: little-endian. A 4-byte signature, width, height, a number that is always 1, 16 bits per pixel, and four masks that tell which bits belong to transparency, red, green and blue. The pixels follow without packing.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Game Extractor](https://github.com/wattostudios/GameExtractor), file `IMG_GMI.java`
