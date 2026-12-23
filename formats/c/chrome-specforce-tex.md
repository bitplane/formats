---
id: chrome-specforce-tex
name: "Chrome SpecForce TEX"
also_known_as: []
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: []
developers: []
first_released: "~2008"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["chromeSpecForceTEX"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# Chrome SpecForce TEX

Pictures for the surfaces of 3D objects in the PC game Chrome SpecForce.

## How to recognise it

No signature is known. The extension is `.tex`, which many games use.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| gameextractor | decodes the picture: its source reads DXT1 and DXT3 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/master/SUPPORTED.md>

## Samples

- [dexvert samples: chromeSpecForceTEX](https://sembiance.com/fileFormatSamples/image/chromeSpecForceTEX/)

## Original software

None recorded yet.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): has the same kinds of packed pixels

## Technical specification

From Game Extractor. All numbers have 4 bytes. After 4 bytes of unknown meaning come the kind of packing (1 for DXT1, 4 for DXT3), the width and the height. The pixels follow after 8 more unknown bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Game Extractor: `Viewer_TEX_ChromeSpecForce`](https://github.com/wattostudios/GameExtractor/blob/master/src/org/watto/ge/plugin/viewer/Viewer_TEX_ChromeSpecForce.java)
