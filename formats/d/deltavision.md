---
id: deltavision
name: "DeltaVision"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["dv", "r3d"]
mime_types: []
platforms: []
developers: ["Applied Precision"]
first_released: "~1993"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "DeltaVision"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# DeltaVision

DeltaVision is the image file of the DeltaVision microscopes and their softWoRx software, by Applied Precision. It holds stacks of pictures over depth, time and wavelength, and is based on the [MRC](../m/mrc-medical-research-council.md) format.

## How to recognise it

Extensions `.dv` and `.r3d`; also `.r3d_d3d` for processed stacks. A 16-bit value at offset 96 is `C0 A0` (little-endian file) or `A0 C0` (big-endian). Bio-Formats also checks that offset 208 does not hold `MAP`, which marks an MRC file.

## Versions and variants

Bio-Formats knows an older and a newer header, told apart by a type number (100 for the newer one), and a separate variant with the extension `.rcpnl`, which needs its own reader.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | decodes the picture: all planes, with the metadata from the two optional log files; read only |
| Deltavision Opener, DV Loader (ImageJ plugins) | listed by the ArchiveTeam wiki; not checked |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: DeltaVision](https://bio-formats.readthedocs.io/en/stable/formats/deltavision.html), which says a DV specification exists but does not link it
- [DeltavisionReader.java](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/DeltavisionReader.java) documents the header in code

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MRC (Medical Research Council)](../m/mrc-medical-research-council.md): the format it is based on

## Technical specification

From Bio-Formats: byte order varies. A header of 1,024 bytes, then an extended header whose size is given at offset 92, then uncompressed planes. The number of wavelengths is at offset 196. Depth, wavelength and time planes come in one of several orders set in the header. The extended header holds numbers for each plane, such as time, position and exposure.

## Open questions and notes

The links to the softWoRx manual and plugins come from the ArchiveTeam wiki and were not opened.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DeltaVision), CC0
- Date: no source
- [Bio-Formats: DeltaVision](https://bio-formats.readthedocs.io/en/stable/formats/deltavision.html)
- [Bio-Formats: `DeltavisionReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/DeltavisionReader.java)
