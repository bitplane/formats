---
id: ignition-pic
name: "Ignition PIC and TEX"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["pic", "tex"]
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

# Ignition PIC and TEX

Pictures and textures from Ignition, a racing game for the PC.

## How to recognise it

Extension `.pic`. There is no signature. The first 4 bytes are the length of the file (Game Extractor). A `.tex` file has no header at all; its length is a multiple of 64, and the palette file `SYS.COL` is in the same folder or in one above it.

## Versions and variants

- `.pic`: a picture with a header and its own palette.
- `.tex`: a texture, just pixels.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor (Java) | shows both kinds: 256 colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_TEX_Ignition.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX_Ignition.java): the textures

## Samples

- [dexvert samples: ignitionPIC](https://sembiance.com/fileFormatSamples/image/ignitionPIC/)

## Original software

- Ignition, a game for the PC

## Related formats

None recorded yet.

## Technical specification

From Game Extractor: little-endian. The length of the file, 2 bytes, the width and the height (2 bytes each), and more header fields. A palette part of 776 bytes and the pixels, one byte each, are also in the file.

A `.tex` file is 256 pixels wide, one byte for each pixel, top row first. The height is the length divided by 256. The colours are in `SYS.COL`: 8 bytes that the reader skips, then 256 colours of red, green and blue.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Game Extractor](https://github.com/wattostudios/GameExtractor), `PIC_Ignition`
- [Game Extractor, `Viewer_TEX_Ignition.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX_Ignition.java)
