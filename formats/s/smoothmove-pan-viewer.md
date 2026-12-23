---
id: smoothmove-pan-viewer
name: "SmoothMove Pan Viewer"
also_known_as: []
kinds: ["raster"]
extensions: ["pan"]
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
  dexvert: ["smoothMovePanViewerImage"]
opened_by: "closed program only"
status: draft
needs: ["date", "versions", "specification", "reverse engineering"]
---

# SmoothMove Pan Viewer

No description yet.

## How to recognise it

Names other tools give it: `SmoothMove Pan Viewer :pan:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/master/SUPPORTED.md>

## Samples

- [dexvert samples: smoothMovePanViewerImage](https://sembiance.com/fileFormatSamples/image/smoothMovePanViewerImage/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- the sample is tagged blocks: "IPSM", then a "BTMP" block holding a whole JPEG at byte 64, then "HSPT" (read in the header, not tried)
- no named open reader, but any JPEG extractor should do

## Sources

- Date: no source
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 413
