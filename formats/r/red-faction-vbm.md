---
id: red-faction-vbm
name: "Red Faction VBM"
also_known_as: []
kinds: ["texture"]
extensions: ["vbm"]
mime_types: []
platforms: ["Windows"]
developers: ["Volition"]
first_released: "2001"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["redFactionImage"]
opened_by: "open tool"
status: researched
needs: ["documentation"]
---

# Red Faction VBM

Pictures for walls and objects in the game Red Faction (2001). They can have several frames for moving surfaces.

## How to recognise it

Begins with the text `.vbm`. The extension is `.vbm`.

## Versions and variants

The version number in the file is 1 or 2, according to Game Extractor. What is different is not known.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor (Java) | decodes all frames, at full size only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

- [dexvert samples: redFactionImage](https://sembiance.com/fileFormatSamples/image/redFactionImage/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From Game Extractor's source. All header numbers have 4 bytes and are little-endian: signature, version, width, height, kind of pixel, frames per second, number of frames, and number of smaller copies.

Pixels have 2 bytes. The kind is 0 for 1555 (one bit for transparency), 1 for 4444, and 2 for 565. Each frame has the full picture and then its smaller copies.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Red_Faction_(video_game)>
- [Game Extractor: `Viewer_VPP_VBM_VBM.java`](https://github.com/wattostudios/GameExtractor/blob/master/src/org/watto/ge/plugin/viewer/Viewer_VPP_VBM_VBM.java)
