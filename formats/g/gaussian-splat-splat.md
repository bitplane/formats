---
id: gaussian-splat-splat
name: "3D Gaussian splats (SPLAT)"
also_known_as: ["antimatter15 splat", ".splat"]
kinds: ["3D model or scene"]
extensions: ["splat"]
mime_types: []
platforms: ["Web browser"]
developers: ["antimatter15"]
first_released: "2023"
date_basis: "first version of the viewer in its repository, 11 September 2023"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# 3D Gaussian splats (SPLAT)

A Gaussian splat scene is a cloud of soft, coloured, stretched blobs, made from photographs of a real place. Training programs write such a scene as a [PLY](../p/ply-polygon-file-format.md) file with many properties for each blob. The SPLAT file is a much smaller form for display: it keeps position, size, direction, colour and opacity in 32 bytes and leaves out how the colour changes with the direction of view.

## How to recognise it

There is no header and no mark. The length of the file is a multiple of 32.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| antimatter15/splat | viewer for the web browser; its page also converts a PLY file |
| SplatTransform | converts between many splat formats, reads SPLAT; by PlayCanvas, partly written with the help of AI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The viewer, with a comment on the layout and the conversion from PLY: [main.js](https://github.com/antimatter15/splat/blob/ba182b51b7c2ad5738cdd6741cd63336d27470fb/main.js).
- The same conversion as a Python script: [convert.py](https://github.com/antimatter15/splat/blob/ba182b51b7c2ad5738cdd6741cd63336d27470fb/convert.py).
- An independent reader: [read-splat.ts of SplatTransform](https://github.com/playcanvas/splat-transform/blob/f880c5c18bb10cc8dadbf2947d62ba9c40a3a6d9/src/lib/readers/read-splat.ts).

## Samples

None recorded yet.

## Original software

The [description of the repository](https://github.com/antimatter15/splat/blob/ba182b51b7c2ad5738cdd6741cd63336d27470fb/README.md) links the viewer, which runs in the browser.

## Related formats

The source of the data is normally a [PLY](../p/ply-polygon-file-format.md) file. Several other compact forms for the same kind of scene exist, among them [KSPLAT](../k/ksplat-gaussian-splats.md), [SPZ](../s/spz-gaussian-splats.md) and [SOG](../s/sog-gaussian-splats.md); they are different formats.

## Technical specification

The file is a row of records of 32 bytes. Floats have 32 bits and are stored low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | position x, y, z (floats) |
| 12 | 12 | size along the three axes of the blob (floats) |
| 24 | 4 | red, green, blue, opacity (one byte each) |
| 28 | 4 | rotation, a quaternion with one byte for each part, real part first |

- **Size:** the plain value. The PLY file holds its natural logarithm.
- **Colour:** made from the first three colour values of the PLY file as `0.5 + 0.28209479177387814 * value`, times 255.
- **Opacity:** `1 / (1 + exp(-value))` of the PLY file's value, times 255.
- **Rotation:** each part of the normalised quaternion is stored as `part * 128 + 128`. The viewer gets it back with `(byte - 128) / 128`.

The converters sort the records by size times opacity, the largest first, so that a viewer can show the important blobs while the file is still loading.

## Open questions and notes

- SplatTransform turns a rotation byte back with `byte / 255 * 2 - 1` and then normalises the quaternion. The results differ slightly from those of the viewer.
- The scale of 128 cannot store the value +1 exactly in one byte; the byte arrays used by the converters cut it off at 255.
- The viewer's author is known on GitHub as antimatter15; no other name was looked up.

## Sources

- [main.js](https://github.com/antimatter15/splat/blob/ba182b51b7c2ad5738cdd6741cd63336d27470fb/main.js)
- [convert.py](https://github.com/antimatter15/splat/blob/ba182b51b7c2ad5738cdd6741cd63336d27470fb/convert.py)
- [read-splat.ts of SplatTransform](https://github.com/playcanvas/splat-transform/blob/f880c5c18bb10cc8dadbf2947d62ba9c40a3a6d9/src/lib/readers/read-splat.ts)
