---
id: hitachi-raster-format
name: "Hitachi Raster Format"
also_known_as: []
kinds: ["raster"]
extensions: ["hrf"]
mime_types: []
platforms: []
developers: []
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hitachiRaster"]
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "specification", "samples", "original software", "reverse engineering"]
---

# Hitachi Raster Format

A picture format with the name of the Japanese maker Hitachi. It was probably used in drawing offices, because files begin with `CADC/KR RST`.

## How to recognise it

Extension `.hrf`. All 15 files that TrID saw begin with `CADC/KR RST`.

Names other tools give it: `Hitachi Raster Format bitmap`.

## Versions and variants

None were found.

## What opens it

No open reader was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

| Program | What it does |
|---|---|
| Image Alchemy (DOS) | reads, according to dexvert, which could not test it |
| dexvert | identifies only |

## Documentation

None found yet.

## Samples

dexvert's author found no working files.

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [dexvert: `src/format/image/hitachiRaster.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/hitachiRaster.js)
- <https://archive.org/details/alchemy.1.10.tar>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Hitachi Raster Format bitmap)
