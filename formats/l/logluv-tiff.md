---
id: logluv-tiff
name: "LogLuv TIFF"
also_known_as: []
kinds: ["raster"]
extensions: ["tif"]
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
  dexvert: []
opened_by: "library"
status: draft
needs: ["date", "versions", "specification", "samples"]
---

# LogLuv TIFF

No description yet.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | only as a TIFF file; extra data may be ignored |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/Logluv_TIFF>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- Pillow names the compression but its table has no entry for the LogLuv colour type, so it raises an error
- the tiff crate has a decoder in its development source, not in 0.11.2, which image-rs uses

## Sources

- Date: no source
- <https://github.com/image-rs/image-tiff/blob/main/CHANGES.md>
