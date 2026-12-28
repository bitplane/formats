---
id: cytovision
name: "CytoVision images"
also_known_as: []
kinds: ["raster", "scientific or geospatial"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["Applied Imaging", "Leica Biosystems"]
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
needs: ["date", "versions", "samples", "specification", "reverse engineering", "original software"]
---

# CytoVision images

Pictures of chromosomes from CytoVision, a program for genetics laboratories. Applied Imaging made it. It now belongs to Leica Biosystems, which still sells it.

## How to recognise it

| First bytes | What it is |
|---|---|
| `CE DA DE FA` | metaphase: chromosomes spread out in a cell |
| `ED AD EF AC` | karyotype: chromosomes sorted in pairs |
| `0B 00 03 00` | FISH probe |
| `ED FE DA BE` or `ED AB ED FE` | FLEX file |
| `AD FD EA AD` | RATS file |

This is from the `file` program. The names of the kinds fit those in the user guide of CytoVision DX, but the guide gives neither first bytes nor file endings. In it a "flexible screen" is a sheet on which the user puts several pictures together; that is probably the FLEX file.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| CytoVision DX, Leica Biosystems (closed) | the current program. It can save a picture as BMP, TIFF, PNG, JPEG or GIF |

No open reader was found.

## Documentation

- [CytoVision DX 9.0 user guide](https://www.leicabiosystems.com/sites/default/files/media_product-download/2025-11/CytoVision_DX_User_Guide-23MAN9D04.A_de-DE.pdf), Leica Biosystems, 2024, in German: the kinds of pictures and how to export them. The files themselves are not described
- [FDA summary K042542](https://www.accessdata.fda.gov/cdrh_docs/reviews/K042542.pdf) (PDF): what the program was for and who made it
- [CytoVision](https://web.archive.org/web/19961225170850/http://www.aicorp.com:80/cytovision.html), the maker's page of October 1996: what the program was for. So the program is at least that old; nothing says so of the files

## Samples

None found yet.

## Original software

- CytoVision, for Windows. It is sold together with a microscope and scanner; no public copy and no demo were found. The current version is CytoVision DX, see its [user guide](https://www.leicabiosystems.com/sites/default/files/media_product-download/2025-11/CytoVision_DX_User_Guide-23MAN9D04.A_de-DE.pdf)

## Related formats

None known.

## Technical specification

Not known.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [file: magic/Magdir/images](https://github.com/file/file/blob/30349adcf563d00c361ead15fd93b336565d2ae8/magic/Magdir/images), entries by Gustavo Junior Alves
- [CytoVision DX 9.0 user guide](https://www.leicabiosystems.com/sites/default/files/media_product-download/2025-11/CytoVision_DX_User_Guide-23MAN9D04.A_de-DE.pdf)
- [FDA summary K042542](https://www.accessdata.fda.gov/cdrh_docs/reviews/K042542.pdf)
- [CytoVision](https://web.archive.org/web/19961225170850/http://www.aicorp.com:80/cytovision.html), 1996
