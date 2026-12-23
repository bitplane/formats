---
id: stj-stereoscopic
name: "STJ stereoscopic"
also_known_as: []
kinds: ["raster"]
extensions: ["stj"]
mime_types: []
platforms: []
developers: []
first_released: "~2003"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["stjStereoscopic"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# STJ stereoscopic

No description yet.

## How to recognise it

Names other tools give it: `STJ Stereoscopic bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| JPEG readers (libjpeg, Pillow and others) | decodes the picture: the sample is an ordinary JPEG holding both views side by side or alike (header read, not tried) |
| wuimg (C, open source) | decodes the picture: lists stj among its JPEG extensions as "Stereoscopic JPEG" |
| konvertor (run by dexvert, win7) | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/master/SUPPORTED.md>

## Samples

- [dexvert samples: stjStereoscopic](https://sembiance.com/fileFormatSamples/image/stjStereoscopic/)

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
- [wuimg: `src/comptime.py`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/comptime.py)
- [dexvert: `src/format/image/stjStereoscopic.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/stjStereoscopic.js)
