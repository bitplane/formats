---
id: mdvol
name: "Space Volume Type 1 (mdvol)"
also_known_as: ["Mark Dow volume"]
kinds: ["scientific or geospatial"]
extensions: ["vol"]
mime_types: []
platforms: []
developers: ["Mark Dow"]
first_released: "2001"
date_basis: "date in the description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples", "original software", "software that opens it", "second reader"]
---

# Space Volume Type 1 (mdvol)

A volume format with a header of 10,000 bytes, most of it text that explains the format to whoever finds the file.

## How to recognise it

- The file starts with `mdvol1`.

## Versions and variants

None recorded.

## What opens it

No program for current systems was found.

## Documentation

- [.vol file format specifications](https://paulbourke.net/dataformats/vol/), Mark Dow's description of January 2001 on Paul Bourke's site

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Paul Bourke's volumetric data format](../b/bourke-volumetric.md): another small volume format described on the same site

## Technical specification

Numbers are little-endian.

| Offset | Type | Content |
| --- | --- | --- |
| 0 | 5 bytes | `mdvol` |
| 5 | 1 byte | `1`, the version |
| 6 | uint32 | 10000, length of the header |
| 10 | uint32 x 3 | Size in x, z, y |
| 22 | float32 x 3 | Size of a voxel in x, z, y, in mm; 0 if not known |
| 34 | float32 x 2 | Black and white point for display, 0 to 1 |
| 42 | float32 | Gamma for display |
| 46 | 3 bytes | `g08` grey, `i08` index, `c24` red, green, blue |
| 49 | 4900 bytes | Description of the format itself |
| 4949 | 151 bytes | Title |
| 5100 | 4900 bytes | Description of the volume |
| 10000 | | Voxels |

x changes fastest, then z, then y. All three run in the negative direction.

## Open questions and notes

- The summary at the top of the description names a 16-bit grey type, `g16`, where the table has `i08`.
- A colour table for `i08` is not part of this version. Later versions have one, says the page.

## Sources

- [.vol file format specifications](https://paulbourke.net/dataformats/vol/)
