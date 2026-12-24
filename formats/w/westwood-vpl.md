---
id: westwood-vpl
name: "Westwood voxel light table (VPL)"
also_known_as: ["voxels.vpl", "Voxel Palette Library"]
kinds: ["raster"]
extensions: ["vpl"]
mime_types: []
platforms: ["Windows"]
developers: ["Westwood Studios"]
first_released: "<=2000"
date_basis: "sourced limit: the year of Red Alert 2, whose file was read"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "none known"
status: researched
needs: ["date", "samples", "software that opens it"]
---

# Westwood voxel light table (VPL)

A table that the games Tiberian Sun and Red Alert 2 use to light their voxel models. For each brightness it tells which colour number takes the place of another.

## How to recognise it

The usual file `voxels.vpl` has 8976 bytes.

## Versions and variants

None recorded yet.

## What opens it

None known.

## Documentation

- ra2-engine, [voxel-render.md](https://github.com/omarelarab/ra2-engine/blob/a8cfdccfef8592c13a6517c3fb76d834b1534027/docs/re/voxel-render.md): description worked out from the game Red Alert 2

## Samples



## Original software

- Command & Conquer: Red Alert 2, Tiberian Sun

## Related formats

- [Westwood SHP](../w/westwood-shp.md), the flat pictures of the same games

## Technical specification

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | first colour number of the player's colours |
| 4 | 4 | last one |
| 8 | 4 | number of tables n, 32 in the usual file |
| 12 | 4 | not used |
| 16 | 768 | 256 colours, 3 bytes each |
| 784 | n × 256 | the tables, one after the other |

- New colour number = byte at 784 + brightness × 256 + old colour number.
- The game works out the brightness, 0 to 31, from the direction a voxel faces and the light. In the usual file table 8 leaves nearly all colours as they are, lower ones are darker, higher ones brighter.
- Red Alert 2 paints with the colours of the landscape. It reads the 256 colours in this file but doesn't use them. The numbers at 0 and 4 have no effect there either.

## Open questions and notes

- The description doesn't tell the byte order of the numbers or the range of the colour values.
- The voxel models themselves (VXL, HVA) aren't described here.
- This rests on one description. Another program that reads the file was seen in a search but not compared.

## Sources

- Date: <https://en.wikipedia.org/wiki/Command_%26_Conquer:_Red_Alert_2>
- [voxel-render.md](https://github.com/omarelarab/ra2-engine/blob/a8cfdccfef8592c13a6517c3fb76d834b1534027/docs/re/voxel-render.md)
