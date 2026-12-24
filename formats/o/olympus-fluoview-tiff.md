---
id: olympus-fluoview-tiff
name: "Olympus FluoView TIFF"
also_known_as: ["Andor Bio-Imaging Division TIFF", "ABD TIFF"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["tif", "tiff"]
mime_types: []
platforms: []
developers: ["Olympus"]
first_released: "~2002"
date_basis: "sourced limit: the date of the maker's specification"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Olympus FluoView TIFF

A microscope picture from Olympus FluoView, a program for confocal microscopes. It is an ordinary [TIFF](../t/tiff.md) with extra tags that describe the stack of pictures.

## How to recognise it

A TIFF with tag 34361 (called MMHEADER) or 34362 (MMSTAMP). In Olympus files the picture description contains the word `FLUOVIEW`.

## Versions and variants

Andor microscope programs write the same tags. Their picture description begins with `Andor`. Bio-Formats lists them as "Andor Bio-Imaging Division (ABD) TIFF".

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats (open source) | reads both kinds, with the extra facts |
| any TIFF reader | should show the pictures without the extra facts; not tested |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: Olympus FluoView TIFF](https://bio-formats.readthedocs.io/en/stable/formats/olympus-fluoview-tiff.html)
- [Bio-Formats: FluoviewReader.java](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/FluoviewReader.java), with the layout of the tag
- Olympus's own specification, dated 14 November 2002, is held by the Bio-Formats team. They say that they can't pass it on.

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [TIFF](../t/tiff.md)
- [Olympus FluoView image](../o/olympus-fluoview-image.md): later files from the same maker

## Technical specification

From Bio-Formats' source. Tag 34361 holds:

| Size | What it is |
|---|---|
| 2 | flag |
| 1 | picture type |
| 257 | name |
| 4 | pointer to the data |
| 4 | number of colours |
| 8 | two pointers about the palette |
| 4 | size of the comment |
| 4 | pointer to the comment |

Then come ten dimensions, each with a 16-byte name, a 32-bit size, two doubles (start and step) and a 64-byte unit. Names include x, y, z, t, ch and event. After them come facts about the brightness: the kind of map, its lowest and highest values, gamma and offset. The last part is about a grey channel.

Tag 34362 holds the position of one picture in each dimension.

## Open questions and notes

None recorded yet.

## Sources

- Date, the date of the maker's specification: <https://bio-formats.readthedocs.io/en/stable/formats/olympus-fluoview-tiff.html>
- [Bio-Formats: FluoviewReader.java](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/FluoviewReader.java)
