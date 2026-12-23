---
id: princeton-instruments-spe
name: "Princeton Instruments SPE"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["spe"]
mime_types: []
platforms: []
developers: ["Princeton Instruments"]
first_released: "~1990"
date_basis: "unsourced estimate"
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

# Princeton Instruments SPE

The picture format of cameras by Princeton Instruments, used in laboratories. A file can hold a series of pictures.

## How to recognise it

No signature was found in the sources read. The header is always 4100 bytes long.

## Versions and variants

| Kind | What differs |
|---|---|
| before 3 | all details are in the header |
| 3 | an XML text at the end of the file holds the details |

The version is a number at offset 1992. From the [imageio plugin](https://github.com/imageio/imageio/blob/master/imageio/plugins/spe.py).

## What opens it

| Program | What it does |
|---|---|
| Gwyddion | reads, as a map of heights or brightness |
| Bio-Formats | reads the pixels |
| imageio | reads, for Python; also gives the details in the header |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: SPE](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- [imageio: `spe.py`](https://github.com/imageio/imageio/blob/master/imageio/plugins/spe.py), with the positions of many fields

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Low byte first. The header gives the width at offset 42, the height at 656, the number type at 108 and the number of pictures at 1446. The pixels start at 4100 and are not compressed. They can be 32-bit floating point or 16 or 32-bit whole numbers.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Gwyddion: supported file formats](http://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [Bio-Formats: `SPEReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/SPEReader.java)
- <https://github.com/imageio/imageio/blob/master/imageio/plugins/spe.py>
