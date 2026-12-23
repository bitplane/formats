---
id: pcoraw
name: "PCORAW (PCO recorder)"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["pcoraw", "rec"]
mime_types: []
platforms: []
developers: ["PCO"]
first_released: "~2008"
date_basis: "estimate, with a sourced limit of <=2013"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "versions", "specification", "samples"]
---

# PCORAW (PCO recorder)

Recordings from PCO scientific cameras. Ordinary TIFF readers can open the files.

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
| Bio-Formats | reads; lists the extensions `.pcoraw` and `.rec`; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: PCORAW](https://bio-formats.readthedocs.io/en/stable/formats/pcoraw.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md): the container
- [PCO B16](../p/pco-b16.md): the same company's single-picture format

## Technical specification

Not written yet.

## Open questions and notes

- No description from PCO was found.

## Sources

- Date: <https://raw.githubusercontent.com/ome/bio-formats-documentation/master/sphinx/about/whats-new.rst>
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
