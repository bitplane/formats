---
id: cytovision
name: "CytoVision images"
also_known_as: []
kinds: ["raster", "scientific or geospatial"]
extensions: []
mime_types: []
platforms: []
developers: ["Applied Images"]
first_released: ""
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "samples", "documentation", "specification", "reverse engineering", "original software"]
---

# CytoVision images

Pictures of chromosomes from CytoVision, a program for genetics laboratories by Applied Images.

## How to recognise it

| First bytes | What it is |
|---|---|
| `CE DA DE FA` | metaphase: chromosomes spread out in a cell |
| `ED AD EF AC` | karyotype: chromosomes sorted in pairs |
| `0B 00 03 00` | FISH probe |
| `ED FE DA BE` or `ED AB ED FE` | FLEX file |
| `AD FD EA AD` | RATS file |

This is from the `file` program. No other source was found for it.

## Versions and variants

No versions were found.

## What opens it

No open reader was found.

## Documentation

None found.

## Samples

None found yet.

## Original software

None found yet.

## Related formats

None known.

## Technical specification

Not known.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [file: magic/Magdir/images](https://github.com/file/file/blob/master/magic/Magdir/images), entries by Gustavo Junior Alves
