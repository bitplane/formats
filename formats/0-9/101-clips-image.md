---
id: 101-clips-image
name: "101 Clips image"
also_known_as: []
kinds: ["raster"]
extensions: ["img"]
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
  dexvert: ["oneOhOneClipsImage"]
opened_by: "closed program only"
status: draft
needs: ["date", "versions", "specification", "reverse engineering"]
---

# 101 Clips image

No description yet.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Konvertor | named in its format list, depth unknown: through dexvert |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/main/SUPPORTED.md>
- Notes: the header of an OLE presentation stream; the samples hold a Windows metafile from byte 40 on

## Samples

- [dexvert samples: oneOhOneClipsImage](https://sembiance.com/fileFormatSamples/image/oneOhOneClipsImage/)
- 15 on the sample site

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- callFunction removed: it only changes one byte and hands the file to Konvertor, a closed program

## Sources

- Date: no source
- [dexvert: `src/format/image/oneOhOneClipsImage.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/oneOhOneClipsImage.js)
