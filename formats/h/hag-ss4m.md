---
id: hag-ss4m
name: "HAG SS4M"
also_known_as: []
kinds: ["raster"]
extensions: ["ss"]
mime_types: []
platforms: []
developers: []
first_released: "?1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hagSS4M"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "original software"]
---

# HAG SS4M

A picture from the data files (`.hag`) of a computer game. Which game was not found out in this pass.

## How to recognise it

Extension `.ss`. Files begin with `SS4M` (Game Extractor).

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor (Java) | decodes the picture: 256 colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: hagSS4M](https://sembiance.com/fileFormatSamples/image/hagSS4M/)

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

From Game Extractor: `SS4M`, a number, and then blocks, each with a 4-letter name and its length. The palette block has the number of colours, then the colours with 6 bits per colour part.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Game Extractor](https://github.com/wattostudios/GameExtractor), `HAG_SS_SS4M`
