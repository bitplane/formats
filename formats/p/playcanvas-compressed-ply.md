---
id: playcanvas-compressed-ply
name: "PlayCanvas compressed PLY (3D Gaussian splats)"
also_known_as: ["compressed.ply", "compressed PLY"]
kinds: ["3D model or scene"]
extensions: ["ply"]
mime_types: []
platforms: ["Web browser"]
developers: ["PlayCanvas"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# PlayCanvas compressed PLY (3D Gaussian splats)

A normal PLY file that holds a cloud of Gaussian splats in a packed form. Each group of 256 splats has its own box, and the splats inside need only 16 bytes each. Ordinary PLY programs can read the file but not make sense of the packed numbers.

## How to recognise it

A [PLY Polygon File Format](../p/ply-polygon-file-format.md) file with the elements `chunk` and `vertex`. The `vertex` element has the four 32-bit properties `packed_position`, `packed_rotation`, `packed_scale` and `packed_color`.

## Versions and variants

- The `chunk` element has 12 properties, or 18 if it also gives the limits of the colours.
- A third element `sh` with 9, 24 or 45 byte properties is optional.

## What opens it

| Program | What it does |
|---|---|
| [SplatTransform](https://github.com/playcanvas/splat-transform/blob/f880c5c18bb10cc8dadbf2947d62ba9c40a3a6d9/src/lib/readers/decompress-ply.ts) (TypeScript, partly written with the help of AI) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [decompress-ply.ts](https://github.com/playcanvas/splat-transform/blob/f880c5c18bb10cc8dadbf2947d62ba9c40a3a6d9/src/lib/readers/decompress-ply.ts): how it is recognised and unpacked

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PLY Polygon File Format](../p/ply-polygon-file-format.md): the container.
- [SOG (Spatially Ordered Gaussians)](../s/sog-gaussian-splats.md): the newer format by the same maker.
- [3D Gaussian splats (SPLAT)](../g/gaussian-splat-splat.md), [3D Gaussian splats (KSPLAT)](../k/ksplat-gaussian-splats.md), [SPZ (compressed 3D Gaussian splats)](../s/spz-gaussian-splats.md): other compact forms.

## Technical specification

**Element `chunk`**, one for each 256 splats (the last one may be for fewer). All properties are 32-bit floats: `min_x`, `min_y`, `min_z`, `max_x`, `max_y`, `max_z`, the same six with `scale_` before the letter (`min_scale_x` and so on), and optionally `min_r`, `min_g`, `min_b`, `max_r`, `max_g`, `max_b`. Splat `i` belongs to chunk `i / 256`.

**Element `vertex`**, four unsigned 32-bit numbers:

| Property | Bits from the top | Meaning |
|---|---|---|
| `packed_position` | 11, 10, 11 | x, y, z |
| `packed_scale` | 11, 10, 11 | natural logarithm of the size along the three axes |
| `packed_color` | 8, 8, 8, 8 | red, green, blue, opacity |
| `packed_rotation` | 2, 10, 10, 10 | which part is the largest, then the other three |

- Each field is divided by its highest possible value, which gives a number from 0 to 1. Position and size then lead from the lowest to the highest value of the chunk. The colours do the same if the chunk has limits for them.
- **Rotation:** the parts are counted with the real part first. The largest is left out. Each of the others is `(field - 0.5) * sqrt(2)`, with the field as a number from 0 to 1. The left-out part follows from the length 1.
- **Colour:** the value is the colour to show. The first harmonic is `(colour - 0.5) / 0.28209479177387814`.

**Element `sh`:** the properties `f_rest_0`, `f_rest_1` and so on, one byte each. The byte 0 means -4 and 255 means 4. The others mean `((byte + 0.5) / 256 - 0.5) * 8`.

## Open questions and notes

- The PlayCanvas engine reads these files too; its code was not opened for this page, and no other reader was searched for.

## Sources

- Date: no source
- [decompress-ply.ts](https://github.com/playcanvas/splat-transform/blob/f880c5c18bb10cc8dadbf2947d62ba9c40a3a6d9/src/lib/readers/decompress-ply.ts)
