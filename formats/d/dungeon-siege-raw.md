---
id: dungeon-siege-raw
name: "Dungeon Siege raw"
also_known_as: []
kinds: ["texture"]
extensions: ["raw"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "2002"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dungeonSiegeRawImage"]
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# Dungeon Siege raw

The texture format of the PC game Dungeon Siege. A file holds one picture of 32 bits per pixel, usually inside the game's `.dsres` archives.

## How to recognise it

Extension `.raw`. Files begin with `ipaR8888`.

## Versions and variants

No other kinds were found.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | decodes the picture: reads the first picture only; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: dungeonSiegeRawImage](https://sembiance.com/fileFormatSamples/image/dungeonSiegeRawImage/)

## Original software

- Dungeon Siege (2002), Windows game

## Related formats

None recorded yet.

## Technical specification

From Game Extractor: little-endian. `ipaR8888`, 4 bytes that are skipped, width and height in 2 bytes each, then pixels of four bytes (red, green, blue, alpha), bottom row first.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dungeon_Siege>
- [Game Extractor](https://github.com/wattostudios/GameExtractor), `Viewer_DSRES_DSIGTANK_RAW`
