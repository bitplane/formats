---
id: hamamatsu-ndpi
name: "Hamamatsu NDPI"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["ndpi"]
mime_types: []
platforms: []
developers: []
first_released: "~2005"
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

# Hamamatsu NDPI

No description yet.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow | only as a TIFF file; extra data may be ignored |
| ImageMagick | only as a TIFF file; extra data may be ignored |
| image-rs | only as a TIFF file; extra data may be ignored |
| Bio-Formats | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://bio-formats.readthedocs.io/en/stable/supported-formats.html>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- only the smaller levels are likely to open: a full slide is one JPEG larger than JPEG allows, which needs OpenSlide's special handling

## Sources

- Date: no source
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- <https://openslide.org/formats/hamamatsu/>
