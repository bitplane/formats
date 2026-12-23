---
id: project-nomads-ntx
name: "Project Nomads NTX"
also_known_as: []
kinds: ["texture"]
extensions: ["ntx"]
mime_types: []
platforms: ["Windows"]
developers: ["Radon Labs"]
first_released: "2002"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["projectNomadsTexture"]
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# Project Nomads NTX

Textures from the 2002 computer game Project Nomads by Radon Labs.

## How to recognise it

Begins `1XTN` (TrID, from 3 files).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| gameextractor | reads the largest picture, as 16-bit colour only; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor: `Viewer_NPK_0KPN_NTX_1XTN.java`](https://github.com/wattostudios/GameExtractor/blob/master/src/org/watto/ge/plugin/viewer/Viewer_NPK_0KPN_NTX_1XTN.java)

## Samples

- [dexvert samples: projectNomadsTexture](https://sembiance.com/fileFormatSamples/image/projectNomadsTexture/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Low byte first. The header holds the number of sizes stored, the width, the height, and where the picture starts and how long it is. The pixels are 16-bit colour (5, 6 and 5 bits), stored from the bottom row up. Four header numbers are not understood.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Project_Nomads>
- [Game Extractor source](https://github.com/wattostudios/GameExtractor/blob/master/src/org/watto/ge/plugin/viewer/Viewer_NPK_0KPN_NTX_1XTN.java)
