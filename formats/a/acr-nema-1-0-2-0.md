---
id: acr-nema-1-0-2-0
name: "ACR-NEMA 1.0 / 2.0"
also_known_as: ["ACR/NEMA 300"]
kinds: ["scientific or geospatial"]
extensions: ["acr", "ima"]
mime_types: []
platforms: []
developers: ["American College of Radiology", "National Electrical Manufacturers Association"]
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification", "samples"]
---

# ACR-NEMA 1.0 / 2.0

The first standards for exchanging medical scanner pictures, from the American College of Radiology and the National Electrical Manufacturers Association. DICOM, which replaced them in 1993, is their third version.

## How to recognise it

Not found as a fixed signature. GDCM's reader treats a file with no DICOM preamble as a possible ACR-NEMA file.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| ACR/NEMA 300 (1.0) | 1985 | First standard, "Digital Imaging and Communications" | [Wikipedia: DICOM](https://en.wikipedia.org/wiki/DICOM) |
| ACR/NEMA 2.0 | 1988 | Second version, over a dedicated cable; extended by others, for example Papyrus | [Wikipedia: DICOM](https://en.wikipedia.org/wiki/DICOM) |
| DICOM | 1993 | Third version, renamed | [Wikipedia: DICOM](https://en.wikipedia.org/wiki/DICOM) |

## What opens it

| Program | What it does |
|---|---|
| GDCM (open source) | decodes the picture: reader source handles "old ACRNEMA with no preamble" and an ACR-NEMA big-endian transfer syntax |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/DICOM>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- DICOM: replaced it. DICOM files are read by the same libraries

## Technical specification

Not written yet.

## Open questions and notes

- What sets one version's files apart from the other's, and a free copy of either standard, were not found. NEMA's site did not give a usable page.

## Sources

- Date: <https://en.wikipedia.org/wiki/DICOM>
- <https://raw.githubusercontent.com/malaterre/GDCM/master/Source/DataStructureAndEncodingDefinition/gdcmReader.cxx>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 116
