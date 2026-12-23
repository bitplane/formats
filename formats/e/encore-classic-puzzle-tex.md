---
id: encore-classic-puzzle-tex
name: "Encore Classic Puzzle TEX"
also_known_as: []
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "?2005"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["encoreClassicPuzzleImage"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Encore Classic Puzzle TEX

A picture format from the PC game collection Encore Classic Puzzle and Board Games, with 256 colours.

## How to recognise it

Extension `.tex`. Files begin with `tex ` and then `L001`, `1001` or `0001` (Game Extractor).

## Versions and variants

What the second part of the signature means was not found.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor | decodes the picture: indexed pictures with their palette; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: encoreClassicPuzzleImage](https://sembiance.com/fileFormatSamples/image/encoreClassicPuzzleImage/)

## Original software

- Encore Classic Puzzle and Board Games, Windows

## Related formats

None recorded yet.

## Technical specification

From Game Extractor: an 8-byte signature, then a palette of 256 colours. The layout after that was not written up here.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Game Extractor](https://github.com/wattostudios/GameExtractor), `Viewer_ZIP_PK_TEX_TEXL001`
