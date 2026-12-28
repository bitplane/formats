---
id: subsurface-viewer-project
name: "SubsurfaceViewer project (SVP)"
also_known_as: []
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["svp", "svps"]
mime_types: []
platforms: ["Windows"]
developers: ["INSIGHT Geologische Software Systeme GmbH"]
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
needs: ["date", "samples", "specification"]
---

# SubsurfaceViewer project (SVP)

A model of the ground in layers for SubsurfaceViewer, a program that shows maps, borehole logs, cross sections and 3D views. Geological services in the Netherlands and Flanders hand out their models this way.

## How to recognise it

A compressed file. A manual says that its content can be seen after the ending is changed to `.zip`, so it should start like a ZIP file. No sample was looked at.

## Versions and variants

- SVP: the model.
- SVPS: a profile saved from the program.

## What opens it

| Program | What it does |
|---|---|
| SubsurfaceViewer | the original program; TNO gives it out free of charge |

## Documentation

- [Manual for SubsurfaceViewer 6](https://www.dov.vlaanderen.be/sites/default/files/pfiles_files/handleiding_subsurfaceviewer_6.pdf), in Dutch, from the Flemish service DOV
- [SubsurfaceViewer at DINOloket](https://www.dinoloket.nl/en/subsurfaceviewer): what the program shows

## Samples

The Dutch models DGM, REGIS II, GeoTOP and DGMdeep can be [asked for at DINOloket](https://www.dinoloket.nl/en/subsurfaceviewer).

## Original software

- [SubsurfaceViewer](https://www.dinoloket.nl/en/subsurfaceviewer), free: TNO sends the installer along with a model that is ordered on this site

## Related formats

None known.

## Technical specification

The Flemish manual lists what is in the file of its model G3Dv2:

| File | Content |
|---|---|
| `.asc` | ArcASCII grids: the base of each layer, and the height of the ground |
| `.blg` | descriptions of the boreholes, with the columns ID and Depth; text |
| `.gleg` | legend: code, description and RGB colour of each layer; text |
| `.gvs` | the layers and their order from top to bottom; text |
| `.shp`, `.shx`, `.dbf` | maps of the faults |
| `.jpg`, `.gif` | pictures that explain the layers |
| `TheModel.esv` | encrypted; the viewer needs it to open the model |

Some maps in it are encrypted too. Their names end in `GSI3DEncrypt`.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Manual for SubsurfaceViewer 6](https://www.dov.vlaanderen.be/sites/default/files/pfiles_files/handleiding_subsurfaceviewer_6.pdf)
- [SubsurfaceViewer at DINOloket](https://www.dinoloket.nl/en/subsurfaceviewer)
