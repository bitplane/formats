---
id: igo-nng-map
name: "iGO and NNG map (FBL)"
also_known_as: ["iGO map", "NNG map"]
kinds: ["scientific or geospatial"]
extensions: ["fbl", "fpa", "hnr", "3dl", "3dc"]
mime_types: []
platforms: ["Android", "iOS"]
developers: ["NNG"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples", "second reader"]
---

# iGO and NNG map (FBL)

Road maps for iGO and other navigation programs by NNG, also built into cars. Each country has a set of files next to each other.

## How to recognise it

`.fbl` and `.fpa` start with `F9 6D 4A 16 6F C5 78 EE`. `.hnr` starts with `E2 66 4C 50 34 C2 7F CE`.

## Versions and variants

| Ending | Content |
|---|---|
| `.fbl` | roads, borders and names |
| `.fpa` | addresses, for searching |
| `.hnr` | help for finding routes, from past traffic |
| `.poi` | places of interest |
| `.spc` | speed cameras |
| `.tmc` | channels for traffic news |
| `.3dl`, `.3dc` | listed as landmarks and buildings in 3D; no source on them was opened |

## What opens it

| Program | What it does |
|---|---|
| iGO (closed) | the original program |

## Documentation

- [Map data format](https://github.com/mretallack/MediaNavToolkit/blob/cdcd91d3daf2e9aafdba3efe9e747b163499a106/docs/mapformat.md), from the project MediaNavToolkit: worked out from files, 2025 maps

## Samples

None recorded yet.

## Original software

- [iGO Primo 9.6.29](https://archive.org/details/igo_20261017), for Android
- [iGO Primo 8.5.9.142948, Israel](https://archive.org/details/navngoigoprimov8.5.9.142948israel), for iOS

None of them was opened for this page.

## Related formats

- [Navitel map (NM2, NM3, NM7)](../n/navitel-map.md) and [OsmAnd map (OBF)](../o/osmand-obf.md): maps of other navigation programs

## Technical specification

- The files are scrambled with a table of 4,096 bytes that repeats.
- Unscrambled, `.hnr` starts with `HNRF`, a version, a time or check number, flags and a text in UTF-16.
- The project also has a program that makes `.fbl` files from OpenStreetMap data.

## Open questions and notes

- Some parts are marked there as only partly worked out. No second description was found to check it against.

## Sources

- Date: no source
- [Map data format](https://github.com/mretallack/MediaNavToolkit/blob/cdcd91d3daf2e9aafdba3efe9e747b163499a106/docs/mapformat.md)
