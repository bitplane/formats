---
id: surfcam-part
name: "SURFCAM part"
also_known_as: ["SURFCAM design file"]
kinds: ["3D model or scene", "vector"]
extensions: ["dsn"]
mime_types: []
platforms: ["Windows"]
developers: ["Surfware"]
first_released: "<=1997"
date_basis: "sourced limit: the CD-ROM with the samples"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# SURFCAM part

Parts drawn for milling, turning and wire cutting in SURFCAM. They hold lines, arcs, curves and free surfaces in 3D.

## How to recognise it

The file begins with `E5 E5 58 02`. The version, `6.0` or `6.1` in the samples, is a text at byte 44.

Files of the demo end in `.dem` and begin with `55 5E 58 02`. Their head can be read, and everything after byte 94 is scrambled, so that only the demo and the teaching version open them. A reader can only say what they are.

## Versions and variants

25 of the samples have `6.0` and two have `6.1`. No difference was found. Files made from IGES by the maker's converter have the name `NONE`, `IGS2DSN` instead of a serial number, and no views.
The numbers were used twice: [SURFCAM 6: what's new](https://archive.org/details/manualzilla-id-5706498) is from May 2012, long after the 6.1 of the samples.

## What opens it

No open reader was found. SURFCAM (closed) opens them, and turns them into IGES files.

## Documentation

None was found for the file. `DSN2IGS.CFG` beside the samples has the settings for the way to IGES, which help to understand the objects.

## Samples

- 27 parts in `SURFCAM.Z` in the folder `SurfCam` of [CHIP Mart 1997](https://discmaster.textfiles.com/browse/23262/). Two of them, `5AXIS` and `BULKHEAD`, hold the same part

## Original software

- A demo of version 6.1 is in the same folder, with a converter between IGES and `.dsn`. The demo saves only `.dem` files
- [SURFCAM 7.0](https://archive.org/details/surfcam-70), archive.org: it needs its hardware key and runs as a demo without it. It was not opened for this page

## Related formats

- None known

## Technical specification

Low byte first. Coordinates are 8-byte floating point, x, y, z. **The unit isn't in the file.** The program takes it from its own setting, and the same part in inches and in millimetres differs only in its numbers. A reader has to say that the unit is uncertain.

The head has 94 bytes, with a name at 4 and a serial number at 36. Then records follow to the end of the file. All begin like this:

| Offset | Type | Meaning |
|---|---|---|
| 0 | u8 | kind |
| 1 | u8 | flags. 4: a table follows the record. 0x80 on a surface: the hidden original of a cut one, not to be drawn. On a layer 1: hidden, 2: visible, but its objects can't be picked |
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
| 11 | list of cut surfaces | 16 + 8 × room | below |
| 12 | NURBS curve | 44 + 8 × (k + n) + 32 × n | below |
| 13 | NURBS surface | 68 + 8 × (k + n + l + m) + 32 × n × m | below |

The table after a record with flag 4 has 44 bytes and 20 more for each entry. The number of entries is its first u16. For a wire frame a reader can skip it, but not for cut surfaces.

**Cubic curve.** At 8 is the number of points as u32. From 52 on there are seven numbers for each: the point, the tangent, and the length to the next point. Each piece is a cubic given by its two ends and the two tangents times the length.

**Surface of patches.** At 8 are n and m as u16. From 88 on there are 14 numbers for each corner: the point, the tangents in the second and the first direction, the twist, and the lengths of the piece in both directions. The lengths can have a minus sign. The second direction runs fastest. At 84 is the place of the first curve that cuts the surface, or 0, as u32.

**NURBS curve.** At 8 are k and n as u16: the degree plus 1, and the number of points. From 44 on there are k + n knots, then the n points, then their n weights. If the weights differ, the byte at 28 has a 4.

**NURBS surface.** At 8 are k, l, n and m as u16. At 16 is the range in both directions, as four numbers. From 68 on there are the k + n knots of the first direction, the l + m of the second, then the points, then the weights. The first direction runs fastest. If the weights differ, the byte at 48 has a 4. All were 1 in the samples, but a quarter of a cylinder that came from IGES has 0.7071. At 64 is the place of the first curve that cuts the surface, or 0, as u32.

**List of cut surfaces.** At 8 is the number of pairs as u16, then the room as u16. From 16 on there are pairs of places in the file, as u32: a surface, and the first of the curves that cut it. The others follow from the table behind that curve.

### Cut surfaces

The table behind a curve says on which surfaces it lies and which side of it they keep. A curve can cut two surfaces, A and B.

| Offset | Type | Meaning |
|---|---|---|
| 0 | u16 | number of entries |
| 2, 6 | u32 | places of surface A and surface B. B can be 0 |
| 10, 14 | u32 | next curve of surface A, and of surface B, or 0 |
| 18 | 2 × f32 | not known. 0, 0.09, 0.25 and 0.5 seen, perhaps tolerances |
| 26 | u16 | flags |
| 28 | u32 | place of the list it belongs to |
| 32, 34 | u16, f32 | where the used part starts: number of an entry, and how far on to the next, 0 to 1 |
| 38, 40 | u16, f32 | where it ends, the same way |
| 44 | 5 × f32 each | the entries: u and v on A, u and v on B, and the curve's own parameter |

On a NURBS surface u and v are in the range of the knots, u in the first direction. On a surface of patches they count patches from 0, u in the second direction.

| Flag for A | for B | Meaning |
|---|---|---|
| 0x02 | 0x80 | last curve of its loop |
| 0x04 | 0x100 | the loop runs through this curve backwards |
| 0x08 | 0x200 | open: from one edge of the surface to another |
| 0x10 | 0x400 | where a closed loop closes: on its first and its last curve |
| 0x20 | 0x800 | **side that is kept: right of the curve if set, left if not** |

Left and right are for somebody who walks along the entries as they are stored, with u to the right and v up. 0x04 doesn't change that. In a loop of several curves the bit of the first one counts for all of it. In files all curves of a loop have the same, although some run backwards.

0x1000 is always set. With 0x8000 the curve is an edge of surface A and doesn't cut it, and the u and v of A are not filled in.

So for each surface: follow its curves, begin a new loop after each last one, and turn the curves that run backwards. A closed loop keeps its inside or its outside. If several keep their inside, they are separate pieces, and all of them are kept. Then take away the holes.

The converter from IGES changes a flat surface with an outline. The kept one becomes a surface of patches, cut down to a box a little larger than the outline, by 0.1 on each side in the known files, and u and v run from 0 to 1 over that box. The whole surface stays in the file, marked as hidden.

## Open questions and notes

- All 27 samples, with 2,731 objects, were read to the last byte. All places in the lists point to a surface and a curve
- All were drawn except the double, and are easy to recognise
- Ten more files with known contents, made from IGES by the converter, were read too. In the five with cut surfaces the area that is kept is right to 0.3%
- The points given by u and v lie on the curves, within 1.3% of their size on NURBS surfaces and 4.3% on patches. All 88 joins in closed loops meet
- The side was seen in the program for single curves and for loops of several. The bit was changed in copies of a known file: on the first curve alone the kept side changes, on any of the others nothing does. The two telephones, `PHONE1` and `PHONE2`, and `BOTTLE` come out whole
- Two known files have 7 loops of 3 to 6 curves, outlines and holes, both ways round. The right side is kept in all of them, the flat areas are right to 0.2%, the joins meet, and 0x10 and 0x02 are where the table above says
- The two numbers at 18 of the table, and flag 0x1000
- How dimensions and texts are stored. No sample has any
- 16 of the objects are on a layer that has no record

## Sources

- `DSN2IGS.CFG` and `README61.WRI` in the package named above
- Layout: worked out for this page from the samples on DiscMaster, from files made with the converter, and from what the demo shows, December 2026
- Date, as a limit: [CHIP Mart 1997](https://discmaster.textfiles.com/browse/23262/)
- [SURFCAM 7.0](https://archive.org/details/surfcam-70)
- [SURFCAM 6: what's new](https://archive.org/details/manualzilla-id-5706498)
