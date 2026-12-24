---
id: keller-lab-block
name: "Keller Lab Block (KLB)"
also_known_as: ["KLB"]
kinds: ["scientific or geospatial"]
extensions: ["klb"]
mime_types: []
platforms: []
developers: ["Keller Lab, Janelia Research Campus"]
first_released: "2015"
date_basis: "sourced; year of the paper that describes the software"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Keller Lab Block (KLB)

KLB is a lossless format for very large microscope pictures of up to five dimensions: width, height, depth, channel and time. The Keller Lab at Janelia Research Campus made it for light-sheet microscopy.

## How to recognise it

By the `.klb` extension. The file has no signature; its first byte is the header version.

## Versions and variants

The first byte of the file is a header version number. No list of versions was found.

## What opens it

| Program | What it does |
|---|---|
| [KLB library](https://github.com/JaneliaSciComp/keller-lab-block-filetype) (C++11, with Matlab and Java wrappers) | the makers' own: reads and writes, using several processor cores |
| ImageJ / Fiji | through the makers' update site, on 64-bit Windows and Linux |
| Bio-Formats | reads only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [README of the KLB library](https://github.com/JaneliaSciComp/keller-lab-block-filetype): includes the whole header
- [Efficient processing and analysis of large-scale light-sheet microscopy data](https://doi.org/10.1038/nprot.2015.111), Nature Protocols, 2015
- [Bio-Formats: Keller Lab Block](https://bio-formats.readthedocs.io/en/stable/formats/keller-lab-block.html)

## Samples

- Bio-Formats' [KLB page](https://bio-formats.readthedocs.io/en/stable/formats/keller-lab-block.html) links to public samples.

## Original software

- [KLB library](https://github.com/JaneliaSciComp/keller-lab-block-filetype): writes it

## Related formats

None recorded yet.

## Technical specification

The header, in order:

| Type | Field |
|---|---|
| 1 byte | header version |
| 5 × 32-bit | size in x, y, z, channel and time |
| 5 × 32-bit float | sampling in each direction, in µm, index or seconds |
| 1 byte | number type of the pixels |
| 1 byte | compression: none or bzip2 |
| 256 bytes | free text |
| 5 × 32-bit | block size in each direction |
| 64-bit each | position of every block |

The picture is cut into blocks, and each is compressed on its own. That lets programs read any part without unpacking the rest. The README doesn't state the byte order.

## Open questions and notes

None recorded yet.

## Sources

- <https://raw.githubusercontent.com/ome/bio-formats-documentation/f6ce28626b8f709ee1b07c2711c77b12ec2e7f21/sphinx/about/whats-new.rst>
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- Date: [journal record](https://doi.org/10.1038/nprot.2015.111), October 2015
- <https://raw.githubusercontent.com/JaneliaSciComp/keller-lab-block-filetype/master/README.md>
- <https://bio-formats.readthedocs.io/en/stable/formats/keller-lab-block.html>
