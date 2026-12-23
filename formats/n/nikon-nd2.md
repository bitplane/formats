---
id: nikon-nd2
name: "Nikon ND2"
also_known_as: ["NIS-Elements ND2"]
kinds: ["scientific or geospatial"]
extensions: ["nd2"]
mime_types: []
platforms: []
developers: ["Nikon", "Laboratory Imaging"]
first_released: "~2006"
date_basis: "estimate, with a sourced limit of <=2009"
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

# Nikon ND2

Microscope pictures from Nikon's program NIS-Elements. One file can hold many pictures: different colours, depths, places and times.

## How to recognise it

| Kind | First bytes |
|---|---|
| Present | `DA CE BE 0A`, and the text `ND2 FILE SIGNATURE CHUNK NAME01!` at byte 16 |
| Old | `00 00 00 0C`, as in [JPEG 2000](../j/jp2.md) files |

The extension is `.nd2`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Old | not found | Pictures packed with JPEG 2000 | [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/nikon-nis-elements-nd2.html) |
| Present | not found | Not packed, or packed with Zip | [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/nikon-nis-elements-nd2.html) |

## What opens it

| Program | What it does |
|---|---|
| NIS-Elements Viewer (Nikon, free of charge) | the owner's own viewer |
| [nd2](https://github.com/tlambert03/nd2) (Python) | reads both kinds; the old kind needs an extra package. Can save as OME-TIFF |
| Bio-Formats (Java) | reads both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: Nikon NIS-Elements ND2](https://bio-formats.readthedocs.io/en/stable/formats/nikon-nis-elements-nd2.html). It says that there is no official specification
- [nd2 documentation](https://talleylambert.com/nd2/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Nikon LIM](../n/nikon-lim.md): an older format from the same makers
- [JPEG 2000 codestream](../j/jpeg-2000-codestream.md): the packing in old files
- [Nikon Elements TIFF](../n/nikon-elements-tiff.md): the same program's TIFF files

## Technical specification

From the source of the Python library nd2. The present kind is a row of blocks. Each begins with the number `0ABECEDA`, the length of its name (4 bytes) and the length of its data (8 bytes), all little-endian. Then come the name and the data.

The last 40 bytes of the file have the text `ND2 CHUNK MAP SIGNATURE 0000001!` and the place of a list of all blocks. The notes about the pictures are mostly XML.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://raw.githubusercontent.com/ome/bio-formats-documentation/master/sphinx/about/whats-new.rst>
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- <https://bio-formats.readthedocs.io/en/stable/formats/nikon-nis-elements-nd2.html>
- [nd2: `_chunk_decode.py`](https://github.com/tlambert03/nd2/blob/main/src/nd2/_parse/_chunk_decode.py)
- [TrID's definitions](https://mark0.net/soft-trid-deflist.html)
