---
id: nikon-elements-tiff
name: "Nikon Elements TIFF"
also_known_as: ["NIS-Elements TIFF"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["tif", "tiff"]
mime_types: []
platforms: []
developers: ["Nikon"]
first_released: ""
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "versions"]
---

# Nikon Elements TIFF

A [TIFF](../t/tiff.md) picture saved by NIS-Elements, Nikon's microscope program, with facts about the picture in extra tags.

## How to recognise it

A TIFF with tag 65332. This is the test that Bio-Formats makes.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats (open source) | reads the picture and the extra facts |
| any TIFF reader | should show the picture without the extra facts; not tested |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: Nikon Elements TIFF](https://bio-formats.readthedocs.io/en/stable/formats/nikon-elements-tiff.html)
- [Bio-Formats: NikonElementsTiffReader.java](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/NikonElementsTiffReader.java)

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [TIFF](../t/tiff.md)
- [Nikon ND2](../n/nikon-nd2.md): the same program's own format
- [Nikon EZ-C1 TIFF](../n/nikon-ez-c1-tiff.md)

## Technical specification

Tag 65332 holds the facts as XML text. If it is empty, tag 65333 has them. Other bytes can come before the first `<`, and there is more than one outermost element, so Bio-Formats puts its own around them. The XML has the same names as the one in ND2 files: size of a pixel, date, lens and channels.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <https://bio-formats.readthedocs.io/en/stable/formats/nikon-elements-tiff.html>
- [Bio-Formats: NikonElementsTiffReader.java](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/NikonElementsTiffReader.java)
