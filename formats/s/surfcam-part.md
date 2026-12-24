---
id: surfcam-part
name: "SURFCAM part"
also_known_as: ["SURFCAM design file"]
kinds: ["3D model or scene", "vector"]
extensions: ["dsn"]
mime_types: []
platforms: ["Windows"]
developers: ["Surfware"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# SURFCAM part

Parts drawn for milling, turning and wire cutting in SURFCAM. They hold lines, arcs, curves and free surfaces in 3D.

## How to recognise it

The file begins with `E5 E5 58 02`. The version, `6.0` or `6.1` in the samples, is a text at byte 44.

## Versions and variants

25 of the samples have `6.0` and two have `6.1`. No difference was found.

## What opens it

No open reader was found. SURFCAM (closed) opens them, and turns them into IGES files.

## Documentation

None was found for the file. `DSN2IGS.CFG` beside the samples has the settings for the way to IGES, which help to understand the objects.

## Samples

- 27 parts in `SURFCAM.Z` in the folder `SurfCam` of [CHIP Mart 1997](https://discmaster.textfiles.com/browse/23262/). Two of them, `5AXIS` and `BULKHEAD`, hold the same part

## Original software

- A demo of version 6.1 is in the same folder

## Related formats

- None known

## Technical specification

Low byte first. Coordinates are 8-byte floating point, x, y, z.

The head has 94 bytes, with a name at 4 and a serial number at 36. Then records follow to the end of the file. All begin like this:

| Offset | Type | Meaning |
|---|---|---|
| 0 | u8 | kind |
| 1 | u8 | flags; 4 means that a table follows the record |
| 2 | u8 | layer |
| 3 | u8 | colour, 0 to 15 |
| 4 | 4 bytes | leftovers in most objects |

| Kind | Object | Length | Data |
|---|---|---|---|
| 1 | point | 32 | the point |
| 2 | line | 56 | two points |
| 5 | surface of patches | 88 + 112 × n × m | below |
| 6 | layer | 42 | name at 8. The layer's number is at 2 |
| 7 | arc or circle | 96 | centre, direction of the axis, direction of the start, sweep in radians, radius |
| 8 | cubic curve | 52 + 56 × n | below |
| 9 | view | 240 | name at 8, then its axes and more |
| 11 | list of trimmed surfaces | 16 + 8 × room | below |
| 12 | NURBS curve | 44 + 8 × (k + n) + 32 × n | below |
| 13 | NURBS surface | 68 + 8 × (k + n + l + m) + 32 × n × m | below |

The table after a record with flag 4 has 44 bytes and 20 more for each entry. The number of entries is its first u16. A reader can skip it.

**Cubic curve.** At 8 is the number of points as u32. From 52 on there are seven numbers for each: the point, the tangent, and the length to the next point. Each piece is a cubic given by its two ends and the two tangents times the length.

**Surface of patches.** At 8 are n and m as u16. From 88 on there are 14 numbers for each corner: the point, the tangents in the second and the first direction, the twist, and the lengths of the piece in both directions. The lengths can have a minus sign. The second direction runs fastest.

**NURBS curve.** At 8 are k and n as u16: the degree plus 1, and the number of points. From 44 on there are k + n knots, then the n points, then their n weights.

**NURBS surface.** At 8 are k, l, n and m as u16. At 16 is the range in both directions, as four numbers. From 68 on there are the k + n knots of the first direction, the l + m of the second, then the points, then the weights. The first direction runs fastest. All weights were 1 in the samples.

**Trimmed surfaces.** At 8 is the number of pairs as u16, then the room as u16. From 16 on there are pairs of places in the file, as u32: a surface, and a curve that lies on it and bounds it. In the samples each surface has one curve.

## Open questions and notes

- All 27 samples, with 2,731 objects, were read to the last byte. All places in the lists point to a surface and a curve
- All were drawn except the double, and are easy to recognise
- The 43 trimming curves drawn lie on their surfaces. The test was coarse, about 2% of the size of a surface
- Which side of a trimming curve is kept was not worked out
- 16 of the objects are on a layer that has no record
- Flags 1 and 2 on layers, perhaps for hidden ones, and the units

## Sources

- `DSN2IGS.CFG` and `README61.WRI` in the package named above
- Layout: worked out for this page from the samples on DiscMaster, December 2026
