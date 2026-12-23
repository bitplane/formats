---
id: ignition-pic
name: "Ignition PIC"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["pic"]
mime_types: []
platforms: []
developers: []
first_released: "~1997"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ignitionPIC"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Ignition PIC

Pictures from Ignition, a racing game for the PC.

## How to recognise it

Extension `.pic`. There is no signature. The first 4 bytes are the length of the file (Game Extractor).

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

- [dexvert samples: ignitionPIC](https://sembiance.com/fileFormatSamples/image/ignitionPIC/)

## Original software

- Ignition, a game for the PC

## Related formats

None recorded yet.

## Technical specification

From Game Extractor: little-endian. The length of the file, 2 bytes, the width and the height (2 bytes each), and more header fields. A palette part of 776 bytes and the pixels, one byte each, are also in the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Game Extractor](https://github.com/wattostudios/GameExtractor), `PIC_Ignition`
