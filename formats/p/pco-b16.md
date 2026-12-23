---
id: pco-b16
name: "PCO B16"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["b16"]
mime_types: []
platforms: []
developers: []
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "PCO B16"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "samples"]
---

# PCO B16

B16 is a raster image file format used by the Camware software for PCO digital camera systems.

## How to recognise it

Files begin with ASCII characters "`PCO-`"

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| pco-tools (Python, Apache 2.0) | decodes the picture: loads .b16 files into an array |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

- An overview of the format can be found in various PCO manuals, such as:
  - [pco.camware User's Manual](http://www.pco.de/fileadmin/user_upload/db/download/MA_CWDCOPIE_0412b.pdf), §8.1
  - [pco.1300 User Manual](http://www.pco.de/fileadmin/user_upload/db/download/pco_1300_V1-03_01.pdf), Appendix 4

- Notes: pco.camware User's Manual, section 8.1

### More links

- [PCO website](http://www.pco.de/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS's Pco16Bit entry uses a made-up 8-byte header, where real files begin "PCO-"
- not credited

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PCO_B16), CC0
- <https://pypi.org/project/pco-tools/>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 317
- <http://www.pco.de/fileadmin/user_upload/db/download/MA_CWDCOPIE_0412b.pdf>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Pco16Bit`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Pco16Bit)
