---
id: sketchup-skm
name: "SketchUp material (SKM)"
also_known_as: []
kinds: ["texture", "document, catalogue or container"]
extensions: ["skm"]
mime_types: []
platforms: ["Windows", "Macintosh"]
developers: ["Google", "Trimble"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date", "MIME type", "documentation"]
---

# SketchUp material (SKM)

A material for the 3D program SketchUp, such as bricks or grass. The file holds a picture and says how large an area it covers. It also holds the colour. SketchUp shows the materials in a list, and the user puts them on the faces of a model.

## How to recognise it

It is a ZIP archive with the files `document.xml`, `documentProperties.xml` and `references.xml`. The extension is `.skm`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Any ZIP program | takes out the picture |
| SketchUp | the program that uses it |

## Documentation

- [Report on SketchUp files](https://zenodo.org/records/3718996/files/VAI_SKP_report_2-0.pdf), Meemoo and VAI, chapter 7.4.6: what is in the archive
- [So why SKM?](https://forums.sketchup.com/t/so-why-skm/126868), SketchUp's forum, May 2020: what the file is good for

## Samples

None recorded yet.

## Original software

- [Google SketchUp 8](https://archive.org/details/google-sketch-up-8)

## Related formats

- [SketchUp model (SKP)](../s/sketchup.md): the models of the same program

## Technical specification

From the report. The archive holds:

| File | What it holds |
|---|---|
| `doc_thumbnail.png` | a small picture of the material |
| `ref/image0_1.jpg` | the picture for the surface, in its own format |
| `document.xml` | the material |
| `documentProperties.xml` | facts about the file |
| `references.xml` | where the pictures are |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Report on SketchUp files](https://zenodo.org/records/3718996/files/VAI_SKP_report_2-0.pdf)
- [So why SKM?](https://forums.sketchup.com/t/so-why-skm/126868)
