---
id: continuous-edge-graphic
name: "Continuous Edge Graphic (CEG)"
also_known_as: ["CEG"]
kinds: ["raster"]
extensions: ["ceg"]
mime_types: []
platforms: []
developers: ["Edsun Laboratories"]
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["continuousEdge"]
opened_by: "AI-written decoder only"
status: researched
needs: ["date", "versions", "samples", "original software", "reverse engineering"]
---

# Continuous Edge Graphic (CEG)

Pictures for the graphics cards called Continuous Edge Graphics (CEG) by Edsun Laboratories.

## How to recognise it

The files have `Edsun CEG` at 2.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| vibe2png (AI-written decoder in dexvert) | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/master/SUPPORTED.md>

## Samples

- [dexvert samples: continuousEdge](https://sembiance.com/fileFormatSamples/image/continuousEdge/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

The only description is by an AI-written decoder in [dexvert](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2png/continuousEdge/continuousEdge.txt), so it may be wrong. By its account the header has 1,000 bytes, with the width at 0x67, the height at 0x69 and 256 colours at 0xC9. The pixels follow, one byte each. Some values are not colours but orders to mix two neighbours or to change the palette.

## Open questions and notes

- No description by the maker was found.

## Sources

- Date: no source
- [dexvert: `src/format/image/continuousEdge.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/continuousEdge.js)
- [dexvert: `bin/vibe2png/continuousEdge/continuousEdge.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2png/continuousEdge/continuousEdge.txt)
- [TrID definitions](https://mark0.net/soft-trid-e.html)
