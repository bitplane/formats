---
id: cadstd-drawing
name: "CadStd drawing"
also_known_as: ["CadStd"]
kinds: ["vector"]
extensions: ["cad"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "~2000"
date_basis: "estimate, with a sourced limit of <=2000"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["cadStdDrawing"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# CadStd drawing

Drawings from CadStd, a simple drawing program for Windows, for plans and technical drawings.

## How to recognise it

The file starts with the text `CADSTD` and the byte `1A`. The extension is `.cad`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| CadStd Lite and Pro (closed, Windows) | original program; the free Lite edition reads all drawings and writes DXF, the Pro edition also writes SVG and HPGL |

## Documentation

None found yet.

## Samples

- TrID's definition was made from 8 files

## Original software

- CadStd Lite 3.1a (2000); Windows 32-bit; limited free edition
- CadStd Lite, several versions, is on archive.org
- Can export DXF
- [CadStd Lite at Softpedia](https://www.softpedia.com/get/Multimedia/Graphic/Graphic-Editors/CadStd-Lite.shtml) (not checked: the site refuses automated readers)

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md): what the program exports

## Technical specification

Not written yet.

## Open questions and notes

- The maker's site, [cadstd.com](https://www.cadstd.com/), was still active in December 2026.

## Sources

- Date: [CadStd Lite v3.1a](https://archive.org/details/cslte31a_zip) on archive.org gives 2000 for the program
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (CadStd drawing)
- <https://archive.org/details/cslte31a_zip>
- [CadStd](https://www.cadstd.com/)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `CadStd drawing`
