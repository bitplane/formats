---
id: powerpoint-embedded-images
name: "PowerPoint embedded images (PPT / PPS)"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["ppt", "pps"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Microsoft"]
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples"]
---

# PowerPoint embedded images (PPT / PPS)

Pictures stored inside a PowerPoint presentation. PowerPoint is Microsoft's program for making slides. This page covers taking the pictures out, not drawing the slides.

## How to recognise it

A `.ppt` or `.pps` file is a Microsoft compound file, beginning `D0 CF 11 E0 A1 B1 1A E1`. The first versions had other files, by TrID's list:

| Version | Start (hexadecimal) |
|---|---|
| 1.0 for the Macintosh, by Forethought | `0B AD DE ED 00 00 00 02` |
| 2.0 | `ED DE AD 0B 02 00 00 00` |
| 3.0 | `ED DE AD 0B 03 00 00 00` |

## Versions and variants

Microsoft's specification covers the binary files of PowerPoint 97, 2000, 2002 and 2003. Older versions are not covered by it.

## What opens it

| Program | What it does |
|---|---|
| XnView | takes out the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Microsoft: [MS-PPT], PowerPoint (.ppt) Binary File Format](https://learn.microsoft.com/en-us/openspecs/office_file_formats/ms-ppt/6be79dde-33c1-4c1b-8ccc-4b2301c08662)

## Samples

None recorded yet.

## Original software

- [PowerPoint](https://winworldpc.com/product/powerpoint) at WinWorld: versions 1.0 to 98, for the Macintosh and Windows
- [PowerPoint Viewer 97](https://archive.org/details/microsoft-powerpoint-viewer-97-version-8.0) (1997)
- [PowerPoint Viewer 2003](https://archive.org/details/microsoft-office-powerpoint-viewer-2003-english) (2004)

The viewers only show presentations. Neither was opened for this page.

## Related formats

None known.

## Technical specification

See Microsoft's specification. It was not studied for this page.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Microsoft_PowerPoint>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 367
- <https://learn.microsoft.com/en-us/openspecs/office_file_formats/ms-ppt/6be79dde-33c1-4c1b-8ccc-4b2301c08662>
- [TrID: Forethought PowerPoint for Mac (v1.0)](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/forethought-powerpoint.trid.xml)
- [TrID: Microsoft PowerPoint (v2.0)](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/ppt-20.trid.xml)
- [TrID: Microsoft PowerPoint (v3.0)](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/ppt-30.trid.xml)
