---
id: tatukgis-project
name: "TatukGIS project (TTKGP, TTKPROJECT)"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["ttkgp", "ttkproject"]
mime_types: []
platforms: []
developers: ["TatukGIS"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "platform", "samples"]
---

# TatukGIS project (TTKGP, TTKPROJECT)

A list of map layers and how to draw them, for the programs of the Polish maker TatukGIS.

## How to recognise it

- `.ttkgp`: text, built like a Windows INI file. TrID's rule, from 6 files, is that it starts with `[TatukGIS Layer1]`.
- `.ttkproject`: XML.

## Versions and variants

- `.ttkgp`: the old kind.
- `.ttkproject`: came with Developer Kernel 11 and version 5 of the Editor and the Viewer. Only this one supports everything the newer programs can do.

## What opens it

| Program | What it does |
|---|---|
| TatukGIS Editor, Viewer and Developer Kernel (closed) | the original programs |

## Documentation

- [Project file format (legacy)](https://docs.tatukgis.com/DK11/doc:project-files-format-legacy): the maker describes `.ttkgp`
- [New, XML based, project file format](https://docs.tatukgis.com/DK11/readme:v11.0:xmlproject)
- [KB10831](https://www.tatukgis.com/Support/KB/Items/KB10831): the two kinds compared
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-t.html)

## Samples

None recorded yet.

## Original software

- [Download page of the Viewer](https://www.tatukgis.com/Downloads/Viewer), TatukGIS: free
- [Download page of the Editor](https://www.tatukgis.com/Downloads/Editor), TatukGIS

None of them was opened for this page.

## Related formats

- [Shapefile](../s/shapefile.md): a usual kind of layer

## Technical specification

In a `.ttkgp` file each layer has a section, such as `[TatukGIS Layer1]`, with the place of the map file in `Path` and its title in `Name`. Settings here win over those in the layer's own `.ini` file.

## Open questions and notes

- The style of a single layer can also be in a `.ttkstyle` file.

## Sources

- Date: no source
- [Project file format (legacy)](https://docs.tatukgis.com/DK11/doc:project-files-format-legacy)
- [New, XML based, project file format](https://docs.tatukgis.com/DK11/readme:v11.0:xmlproject)
- [KB10831](https://www.tatukgis.com/Support/KB/Items/KB10831)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-t.html)
