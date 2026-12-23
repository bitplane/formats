---
id: continuous-edge-graphic-ceg
name: "Continuous Edge Graphic (CEG)"
also_known_as: []
kinds: ["raster"]
extensions: ["ceg"]
mime_types: []
platforms: []
developers: []
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["continuousEdge"]
opened_by: "AI-written decoder only"
status: draft
needs: ["date", "versions", "specification", "original software", "reverse engineering"]
---

# Continuous Edge Graphic (CEG)

No description yet.

## How to recognise it

Names other tools give it: `Continuous Edge Graphic bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| vibe2png (AI-written decoder in dexvert) | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/main/SUPPORTED.md>

## Samples

- [dexvert samples: continuousEdge](https://sembiance.com/fileFormatSamples/image/continuousEdge/)

## Original software

- Best starting point available: only sample files

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- the table counted it as PCX
- the .ceg file has its own 1,000-byte header with the words "Edsun CEG", so no PCX reader takes it

## Sources

- Date: no source
- [dexvert: `src/format/image/continuousEdge.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/continuousEdge.js)
- [dexvert: `bin/vibe2png/continuousEdge/continuousEdge.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2png/continuousEdge/continuousEdge.txt)
