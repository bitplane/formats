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
needs: ["date", "specification", "samples"]
---

# PCORAW (PCO recorder)

Recordings from PCO scientific cameras. Ordinary TIFF readers can open the files.

## How to recognise it

The `.pcoraw` file has a TIFF signature. A text file with the same name, ending in `.rec`, may lie beside it.

## Versions and variants

No versions are recorded.

## What opens it

| Program | What it does |
|---|---|
| Pillow | only as a TIFF file; extra data may be ignored |
| ImageMagick | only as a TIFF file; extra data may be ignored |
| image-rs | only as a TIFF file; extra data may be ignored |
| Bio-Formats | reads, using its TIFF reader for the pictures and the `.rec` file for settings; no writing |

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

A TIFF file with one picture per frame. Bio-Formats' source notes that recordings over 4 GB probably use BigTIFF, but with positions still written as if only 32 bits were available.

## Open questions and notes

- No description from PCO was found.

## Sources

- Date: <https://raw.githubusercontent.com/ome/bio-formats-documentation/master/sphinx/about/whats-new.rst>
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- [Bio-Formats: `PCORAWReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/PCORAWReader.java)
