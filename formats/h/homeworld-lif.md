---
id: homeworld-lif
name: "Homeworld LiF"
also_known_as: []
kinds: ["texture"]
extensions: ["lif"]
mime_types: []
platforms: ["Windows"]
developers: ["Relic Entertainment"]
first_released: "1999"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["homeworldTextureLiF"]
opened_by: "open tool"
status: researched
needs: []
---

# Homeworld LiF

LiF is the texture format of the game Homeworld, by Relic Entertainment.

## How to recognise it

Files begin with `Willy 7` and a zero byte (TrID, from 642 files).

Names other tools give it: `Homeworld Texture :lif:`, `Homeworld Library Image Format image/texture`.

## Versions and variants

None were found. DevIL accepts only version 260.

## What opens it

| Program | What it does |
|---|---|
| DevIL (C++, open source) | decodes the picture: 256 colours with transparency |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: homeworldTextureLiF](https://sembiance.com/fileFormatSamples/image/homeworldTextureLiF/)

## Original software

- Homeworld, a game for Windows

## Related formats

None recorded yet.

## Technical specification

From DevIL: little-endian. `Willy 7`, the version (260), flags (50), width, height, two checksums, the offset of the palette, and two offsets for team colours. The pixels have one byte each, and the palette has 4 bytes per colour.

## Open questions and notes

PNGCrushCS also has an entry for this format, but it gives no source for its layout.

## Sources

- Date: <https://en.wikipedia.org/wiki/Homeworld>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 194
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/HomeworldLif`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/HomeworldLif)
- [DevIL: il_lif.cpp](https://github.com/DentonW/DevIL/blob/master/DevIL/src-IL/src/il_lif.cpp)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Homeworld Library Image Format image/texture)
