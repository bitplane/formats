---
id: oasys-bnd-fwd-gwb
name: "Oasys (BND, FWD, GWB)"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["bnd", "fwd", "gwb"]
mime_types: []
platforms: ["Windows"]
developers: ["Oasys"]
first_released: "<=2014"
date_basis: "sourced limit: the manual of Frew 19.2, 2014, shows files with the ending .fwd"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "documentation"]
---

# Oasys (BND, FWD, GWB)

A format known only from the list of file formats by the maker of Konvertor, a converter for Windows. The list has "Oasys" with the endings `.bnd`, `.fwd`, `.gwb`.

Two of these endings belong to programs for civil engineers by the British maker Oasys, part of Arup: GSA saves its models of buildings as `.gwb`, and Frew its retaining walls as `.fwd`. So these are data for calculations and not pictures.

## How to recognise it

Only the endings are known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Konvertor (Windows, closed) | reads the file, by its own list |

The program was not run for this page.

## Documentation

No description of the bytes was found.

- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which names the format
- [Manual of Frew 19.2](https://archive.org/details/manualzilla-id-5904501) (Oasys, 2014): the program and what its files hold, not the bytes

## Samples

- [Example files by the maker](https://github.com/arup-group/oasys-sample-files/tree/2b8888f38d809ad42d76c70c40b4814ac4f28a71): 453 files with the ending `.gwb`, such as `gsa/10.1/Bridge/Bridge01.gwb`, and four with `.fwd`, such as `frew/20.0/FREWman.fwd`. Some models are there as text too, with the ending `.gwa`

## Original software

- [GSA](https://www.oasys-software.com/products/structural-software/gsa/) (Oasys, Windows, sold today): calculates buildings and bridges, and saves its models as `.gwb`
- [Frew](https://www.oasys-software.com/products/geotechnical-software/frew/) (Oasys, Windows, sold today): calculates retaining walls, and saves its data as `.fwd`

No trial version was seen on these two pages.

## Related formats

- [3D-DOCTOR files](../0-9/3d-doctor.md): another format with the ending `.bnd`
- [Alien Trilogy graphics](../a/alien-trilogy-bnd.md): another format with the ending `.bnd`
- [Interwrite Workspace lesson (GWB)](../i/interwrite-workspace-gwb.md): another format with the ending `.gwb`

## Technical specification

The bytes aren't described anywhere that was found.

## Open questions and notes

- No program of Oasys with the ending `.bnd` was found. That Konvertor means the maker Oasys is concluded from its other two endings.

## Sources

- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
- [GSA-Grasshopper, `SaveGsaModel.cs`](https://github.com/arup-group/GSA-Grasshopper/blob/4c864828684f8841118d5cbc8df1c75fd72d9694/GsaGH/Components/0_Model/SaveGsaModel.cs): "GSA Files (*.gwb)"
- [Manual of Frew 19.2](https://archive.org/details/manualzilla-id-5904501) on archive.org
