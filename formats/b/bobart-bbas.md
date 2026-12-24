---
id: bobart-bbas
name: "BobART surface (BBAS)"
also_known_as: []
kinds: ["texture", "3D model or scene"]
extensions: [".bbas"]
mime_types: []
platforms: ["Windows"]
developers: ["BobCAD-CAM"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "specification"]
---

# BobART surface (BBAS)

Surfaces for BobART, the part of BobCAD-CAM that makes raised (embossed) models from pictures. One list of the program's formats calls them textures.

## How to recognise it

The first byte is `FF`. At offset 4 stands `BobCAD Art Surface` with two bytes for each letter. This comes from TrID, which had four files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| BobCAD-CAM | loads the files into its BobART tree |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The BobART Overview](https://web.archive.org/web/20210117203814/https://bobcad.com/components/webhelp/BobCADCAMV31/en/Content/Merge/BobART/The_BobART_Overview.htm), BobCAD-CAM's manual (archived copy)
- [BobCAD-CAM supported file format types](https://www.machiningcreations.com/bobcad-cam-supported-file-format-types/), Machining Creations
- [TrID's list](https://mark0.net/soft-trid-deflist-b.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

No layout was found. The manual only says that the files are used to make raised models, beside BobART's own `.bart` files and STL models.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [The BobART Overview](https://web.archive.org/web/20210117203814/https://bobcad.com/components/webhelp/BobCADCAMV31/en/Content/Merge/BobART/The_BobART_Overview.htm)
- [BobCAD-CAM supported file format types](https://www.machiningcreations.com/bobcad-cam-supported-file-format-types/)
- [TrID's list](https://mark0.net/soft-trid-deflist-b.html)
