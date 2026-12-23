---
id: lsm
name: "LSM"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["lsm"]
mime_types: []
platforms: []
developers: ["Carl Zeiss AG"]
first_released: "~1997"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "LSM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["date", "versions", "specification", "samples"]
---

# LSM

The Light Sheet Microscope (LSM) image format is based on [TIFF](../t/tiff.md) and is used to store the output of a number of lightsheet microscopes from Zeiss.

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

### More links

- [LSM (Zeiss)](https://en.wikipedia.org/wiki/LSM_%28Zeiss%29)
- [Carl Zeiss Microscopy](http://microscopy.zeiss.com/microscopy/en_de/home.html) – Manufacturer website
- [PyLibTiff](https://github.com/pearu/pylibtiff) – [Python](https://fileformats.archiveteam.org/wiki/Python) library that supports TIFF and LSM files

## Samples

None recorded yet.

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
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/LSM), CC0
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
