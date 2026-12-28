---
id: volumental-bmf
name: "BMF0 foot scan (FleetFeet, Volumental)"
also_known_as: ["BMF"]
kinds: ["3D model or scene"]
extensions: ["bmf"]
mime_types: []
platforms: []
developers: []
first_released: "2020"
date_basis: "sourced limit: the format was first described in December 2020"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["developer", "samples", "original software"]
---

# BMF0 foot scan (FleetFeet, Volumental)

This is the model of a customer's foot, as measured by the 3D scanners of Volumental in shops such as those of the American chain Fleet Feet. The makers have not described it. Paul Bourke worked out the layout from files.

## How to recognise it

The first four bytes are `BMF0` and the last four `FMB0`.

## Versions and variants

None recorded.

## What opens it

No program that opens these files was found.

## Documentation

- [Paul Bourke: FleetFeet / Volumental BMF file format](https://paulbourke.net/dataformats/bmf_2/), with a simpler reading of the same bytes by Maarten de Vries

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org and the repositories on GitHub were searched for the name on 28 December 2026. The site volumental.com belongs to a firm for 3D scanning; no program to load down was looked for there.

## Related formats

[BMF (view3ds and OpenUniverse)](../o/openuniverse-bmf.md) has the same ending but nothing else in common.

## Technical specification

Numbers are little-endian. Whole numbers have 4 bytes, coordinates are 4-byte floats.

| Size | Meaning |
|---|---|
| 4 | `BMF0` |
| 4 | `V0So`: start of the vertices |
| 4 | number of vertices |
| 12 each | x, y, z in metres |
| 4 | `V0Eo`: end of the vertices |
| 4 | `G0So`: probably the start of a group |
| 4 | `F0So`: start of the triangles |
| 4 | number of triangles |
| 12 each | three vertex numbers |
| 4 | `F0Eo` |
| 4 | `N0So`: start of the normals |
| 4 | number of normals, three times the number of triangles |
| 12 each | x, y, z |
| 4 | `N0Eo` |
| 4 | `G0Eo` |
| 4 | `FMB0` |

Every corner of every triangle has its own normal, even where triangles share a vertex.

## Open questions and notes

- The description prints the marks as pairs of numbers, for example 22064 and 21359. Read as little-endian 2-byte numbers, 22064 is the bytes `30 56` ("0V") and 21359 is `6F 53` ("oS"). So the marks may stand in the file as `0VoS` and not as `V0So`. A file is needed to settle this.
- The description does not say whether vertex numbers count from 0 or 1.
- No second description and no program that reads the format was found among those looked at. No wider search was made.

## Sources

- [Paul Bourke: FleetFeet / Volumental BMF file format](https://paulbourke.net/dataformats/bmf_2/)
