---
id: fm-towns-hel
name: "FM Towns HEL"
also_known_as: []
kinds: ["raster", "animation"]
extensions: ["hel"]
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
  dexvert: ["fmTownsHEL"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# FM Towns HEL

HEL (Herahera Animation) is a format for short black-and-white films on the FM Towns, a Japanese computer by Fujitsu.

## How to recognise it

Extension `.hel`. Files begin with `he1` and a zero byte, then `01 00 00 00`.

Names other tools give it: `FM Towns HEL bitmap`, `FM-Towns HEL Animation`, `deark: fmtowns_hel`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: `.hel` only |
| deark | decodes the picture: `.hel` only; saves each frame |
| hel2tif | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: fmTownsHEL](https://sembiance.com/fileFormatSamples/image/fmTownsHEL/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From deark: little-endian. The number of frames, less one, is at offset 8. The frames start at offset 12. Each is 160 by 120 pixels of one bit, 2,400 bytes, and is applied to the picture before it.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [dexvert: `src/format/image/fmTownsHEL.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/fmTownsHEL.js)
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (FM Towns HEL bitmap/animation)
- [deark: `modules/misc2.c` line 3504](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c#L3504)
