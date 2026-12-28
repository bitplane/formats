---
id: hamamatsu-aquacosmos-naf
name: "Hamamatsu Aquacosmos NAF"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["naf"]
mime_types: []
platforms: []
developers: ["Hamamatsu"]
first_released: "~1998"
date_basis: "estimate: no source names the year"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples", "original software"]
---

# Hamamatsu Aquacosmos NAF

A microscope image format of Aquacosmos, a program by Hamamatsu.

## How to recognise it

Extension `.naf`. The first two bytes give the byte order; `II` means little-endian (Bio-Formats).

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats (Java) | reads the pixels; refuses compressed files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: Hamamatsu Aquacosmos NAF](https://bio-formats.readthedocs.io/en/stable/formats/hamamatsu-aquacosmos-naf.html): rates the available information as poor

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "Aquacosmos" and for "Hamamatsu" together with the names of its programs. The [page of HCImage](https://hcimage.com/hcimage-overview/hcimage-live/), a later program of Hamamatsu, names other formats.

## Related formats

None recorded yet.

## Technical specification

From Bio-Formats: the number of series is at offset 98 and a description at offset 192. For each series there are width, height, bits per sample, and the number of channels, slices and times.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Bio-Formats: NAFReader.java](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/NAFReader.java)
- [Bio-Formats: Hamamatsu Aquacosmos NAF](https://bio-formats.readthedocs.io/en/stable/formats/hamamatsu-aquacosmos-naf.html)
