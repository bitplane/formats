---
id: amersham-biosciences-gel
name: "Amersham Biosciences Gel"
also_known_as: ["Molecular Dynamics GEL", "MD GEL"]
kinds: ["scientific or geospatial"]
extensions: ["gel"]
mime_types: []
platforms: []
developers: ["Molecular Dynamics", "Cytiva"]
first_released: "~1993"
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

# Amersham Biosciences Gel

Scans of laboratory gels, made by instruments from Molecular Dynamics, later Amersham Biosciences and now Cytiva. The files are TIFF with extra tags, and the grey values are usually stored in a special scale.

## How to recognise it

A TIFF file that has tag 33445 (`MD FileTag`). The extension is `.gel`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Revision 2 | 15 March 2001 | The revision of the specification that Bio-Formats has | [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/amersham-biosciences-gel.html) |

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats (Java, GPL) | reads the pixels and turns them into real values; no writing |
| TIFF readers | should show the picture, but not with the right scale; not tested |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: Amersham Biosciences GEL](https://bio-formats.readthedocs.io/en/stable/formats/amersham-biosciences-gel.html). Its developers have the specification but may not pass it on
- [Bio-Formats: `GelReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/GelReader.java)
- [AWare Systems: Molecular Dynamics GEL](https://web.archive.org/web/20220118045154/https://www.awaresystems.be/imaging/tiff/tifftags/docs/gel.html), archived copy; the best public description

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md): the format it is built on

## Technical specification

From AWare Systems and Bio-Formats' source. These tags are added to TIFF:

| Tag | Content |
|---|---|
| 33445 | how values are stored: 128 for linear, 2 for square root |
| 33446 | scale |
| 33448 | laboratory |
| 33449 | sample |
| 33450, 33451 | date and time of preparation |
| 33452 | unit |

With square-root storage, the real value is the stored one multiplied by itself and then by the scale. The first page of the file often has the picture without these tags, and a second page has only the tags. The picture is marked as black on white.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Bio-Formats: Amersham Biosciences GEL](https://bio-formats.readthedocs.io/en/stable/formats/amersham-biosciences-gel.html)
- [Bio-Formats: `GelReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/GelReader.java)
- [AWare Systems: Molecular Dynamics GEL](https://web.archive.org/web/20220118045154/https://www.awaresystems.be/imaging/tiff/tifftags/docs/gel.html)
