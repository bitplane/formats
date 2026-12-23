---
id: desr-vff
name: "DESR VFF"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["vff"]
mime_types: []
platforms: []
developers: []
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "DESR VFF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# DESR VFF

Lists of image formats name a "DESR VFF" as a greyscale bitmap file, but no document about it was found. The only `.vff` files that could be traced are those with a `ncaa` text header: [Sun TAAC images](../s/sun-taac-image.md), and the scans of GE micro-CT machines, which use the same header.

## How to recognise it

Extension `.vff`. GE micro-CT files start with `ncaa`, followed by lines of text.

## Versions and variants

| Kind | Difference | Source |
|---|---|---|
| Sun TAAC (Visualization File Format) | colour pictures | see [Sun TAAC image](../s/sun-taac-image.md) |
| GE micro-CT | grey 8- or 16-bit slices, or a whole volume in one file | Bio-Formats `MicroCTReader.java` |

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | decodes the picture: GE micro-CT files, one slice or a volume; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MicroCTReader.java](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/MicroCTReader.java) shows the header fields

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Sun TAAC image](../s/sun-taac-image.md): same signature and header style

## Technical specification

From Bio-Formats, for GE micro-CT: `ncaa`, then lines of the form `name=value;`. `rank` gives the number of dimensions, `size` the length of each, `bits` the bits per value and `elementsize` the size of a value in millimetres. Uncompressed signed values follow the header.

## Open questions and notes

- What "DESR" stands for was not found.
- This page and [Sun TAAC image](../s/sun-taac-image.md) probably describe the same file format and could be merged.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DESR_VFF), CC0
- [Bio-Formats: `MicroCTReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/MicroCTReader.java)
