---
id: volocity
name: "Volocity"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["mvd2", "acff"]
mime_types: []
platforms: []
developers: ["PerkinElmer"]
first_released: "~2003"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "versions", "samples"]
---

# Volocity

Pictures from Volocity, a program for microscope pictures in three dimensions. Libraries (`.mvd2`) and single clippings from them (`.acff`) are different formats.

## How to recognise it

Clippings start with `I` when the low byte comes first, and have the text `FFCA` at byte 5. A library is an `.mvd2` file next to a folder called `Data`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | reads libraries since version 4.3.0 (June 2011) and clippings since 4.3.2 (September 2011); does not write |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: Volocity](https://bio-formats.readthedocs.io/en/stable/formats/volocity.html)
- [Bio-Formats: Volocity Library Clipping](https://bio-formats.readthedocs.io/en/stable/formats/volocity-library-clipping.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From the source of Bio-Formats.

- The `.mvd2` file is a Metakit database. It lists the pictures with their names, channels, sizes and microscope settings.
- The pixels are in the `Data` folder, in files with the extensions `.aisf`, `.aiix`, `.atsf` and `.dat`.
- In an `.acff` file, width, height and depth follow the signature. The pixels can be packed with LZO.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Bio-Formats: `VolocityReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/VolocityReader.java)
- [Bio-Formats: `VolocityClippingReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/VolocityClippingReader.java)
- [Bio-Formats: version history](https://bio-formats.readthedocs.io/en/stable/about/whats-new.html)
