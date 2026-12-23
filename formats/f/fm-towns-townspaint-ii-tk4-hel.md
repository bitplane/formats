---
id: fm-towns-townspaint-ii-tk4-hel
name: "FM Towns TownsPaint II / TK4 / HEL"
also_known_as: []
kinds: ["raster"]
extensions: ["pii", "tk4", "hel"]
mime_types: []
platforms: ["FM Towns"]
developers: []
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["unsupported", "fmTownsHEL"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# FM Towns TownsPaint II / TK4 / HEL

No description yet.

## How to recognise it

Names other tools give it: `FM Towns HEL bitmap`, `FM-Towns HEL Animation`, `deark: fmtowns_hel`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| deark | decodes the picture: .hel only: a black-and-white animation, each frame saved; .pii and .tk4 were not found there |
| hel2tif | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/master/SUPPORTED.md>

## Samples

- [dexvert samples: fmTownsHEL](https://sembiance.com/fileFormatSamples/image/fmTownsHEL/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [dexvert: `src/format/image/fmTownsHEL.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/fmTownsHEL.js)
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
