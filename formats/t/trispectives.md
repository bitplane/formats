---
id: trispectives
name: "TriSpectives workbook and catalogue"
also_known_as: ["TSB", "TSC"]
kinds: ["3D model or scene"]
extensions: ["tsb", "tsc"]
mime_types: []
platforms: ["Windows"]
developers: ["3D/EYE"]
first_released: "<=1995"
date_basis: "sourced limit: the files on the CD"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["reverse engineering"]
---

# TriSpectives workbook and catalogue

Files of TriSpectives, a program for Windows that puts scenes together from ready-made solid shapes. A workbook, `.tsb`, has pages with scenes. A catalogue, `.tsc`, has shapes, colours, surfaces or pictures to be dragged into a scene.

## How to recognise it

Both are compound files (OLE 2) and start with D0 CF 11 E0 A1 B1 1A E1. The names of the entries inside tell them apart; see below.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| TriSpectives (Windows, closed) | the program itself |

## Documentation

No description was found. The text file on the CD only tells what the two kinds of file are for.

## Samples

- [TriSpectives Professional](https://archive.org/details/Trispectives_Professional_3D_Eye_1996) has 13 workbooks and 18 catalogues inside its disc image

## Original software

- [TriSpectives Professional](https://archive.org/details/Trispectives_Professional_3D_Eye_1996) (1996) at the Internet Archive
- Two discs named "VideoExcel": [version 4.0](https://archive.org/details/VideoExcel_TriSpectives_Ver._4.0_TS20110A-J1-99999) and [C1](https://archive.org/details/VideoExcel_TriSpectives_C1_TS20110A-J1-99999) at the Internet Archive. By their lists they have the same kinds of files

The programs were not run.

## Related formats

None known.

## Technical specification

Three workbooks and two catalogues were opened. This is what they have inside:

**Workbook.** The storage `Doc-1` has the streams `Animation`, `Shape Data`, `Document Data` and `Shape Contents`, and a storage `Object` with a number for each thing in the scene. Each of these has a `Shape Data` and a `Shape Contents`. A thing can have other things inside it.

**Catalogue.** Next to the streams `Contents` and `Image Lists` stands a storage `Embedding` with a number for each entry. An entry has `Shape Data` and `Shape Contents` in the catalogue of shapes that was opened. In the catalogue of pictures to stick on it has only a stream `Data`.

What stands in these streams is not known.

## Open questions and notes

None recorded yet.

## Sources

- Date: [TriSpectives Professional](https://archive.org/details/Trispectives_Professional_3D_Eye_1996), whose files are of 16 October 1995
- [TriSpectives Professional](https://archive.org/details/Trispectives_Professional_3D_Eye_1996): three workbooks, two catalogues and the text file
