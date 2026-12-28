---
id: bio-rad-gel-1sc
name: "Bio-Rad Gel 1SC"
also_known_as: ["1SC"]
kinds: ["scientific or geospatial"]
extensions: ["1sc"]
mime_types: []
platforms: []
developers: ["Bio-Rad"]
first_released: "~1998"
date_basis: "unsourced estimate"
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

# Bio-Rad Gel 1SC

Pictures of gels, thin sheets on which laboratories separate DNA or proteins, from cameras and scanners by Bio-Rad.

## How to recognise it

The file starts `AF AF`. The extension is `.1sc`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | decodes the picture: its source reads the pixels |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: Bio-Rad Gel](https://bio-formats.readthedocs.io/en/stable/formats/bio-rad-gel.html)
- [Bio-Formats: `BioRadGelReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/BioRadGelReader.java)

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for Quantity One and had only manuals. The web was searched for the program too. The maker's site, www.bio-rad.com, refuses automated readers, so it was not looked at.

## Related formats

- [Bio-Rad confocal image](../b/biorad-confocal-image.md): microscope pictures by the same company

## Technical specification

Bio-Formats worked the layout out without a specification. After the two bytes at the start comes a chain of records from offset 160 on, each with a code and a length. They lead to the width and height (2 bytes each) and the number of bits. The pixels are at the end of the file or near offset 59,654, and the lowest line comes first. The reader uses several fixed distances, so parts of the layout are not understood.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Bio-Formats: Bio-Rad Gel](https://bio-formats.readthedocs.io/en/stable/formats/bio-rad-gel.html)
