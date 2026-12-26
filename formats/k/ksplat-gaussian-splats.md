---
id: ksplat-gaussian-splats
name: "3D Gaussian splats (KSPLAT)"
also_known_as: [".ksplat", "SplatBuffer"]
kinds: ["3D model or scene"]
extensions: ["ksplat"]
mime_types: []
platforms: ["Web"]
developers: ["mkkellogg"]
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

# 3D Gaussian splats (KSPLAT)

A compact form for clouds of Gaussian splats, the soft coloured blobs of which a scene is made after training on photographs. It belongs to the web viewer GaussianSplats3D by the GitHub user mkkellogg. The splats are sorted into small cubes, so that a position needs only six bytes.

## How to recognise it

No mark. The first byte is 0 and the second is 1 or more (the version). The file is at least 4096 bytes long, because that is the size of the header. The 16-bit number at offset 20 is 0, 1 or 2.

## Versions and variants

Three levels of compression, described below. Harmonics of degree 0, 1 or 2 are supported by the viewer; the size of a splat follows from both.

## What opens it

| Program | What it does |
|---|---|
| [GaussianSplats3D](https://github.com/mkkellogg/GaussianSplats3D/blob/eb2fc4593e3ea5e75388296fcdde2459542d1290/README.md) (JavaScript) | the viewer the format belongs to; reads and writes it |
| [SplatTransform](https://github.com/playcanvas/splat-transform/blob/f880c5c18bb10cc8dadbf2947d62ba9c40a3a6d9/src/lib/readers/read-ksplat.ts) (TypeScript, partly written with the help of AI) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SplatBuffer.js](https://github.com/mkkellogg/GaussianSplats3D/blob/eb2fc4593e3ea5e75388296fcdde2459542d1290/src/loaders/SplatBuffer.js): the layout as the viewer reads and writes it
- [read-ksplat.ts](https://github.com/playcanvas/splat-transform/blob/f880c5c18bb10cc8dadbf2947d62ba9c40a3a6d9/src/lib/readers/read-ksplat.ts): an independent reader

## Samples

None recorded yet.

## Original software

[GaussianSplats3D](https://github.com/mkkellogg/GaussianSplats3D/blob/eb2fc4593e3ea5e75388296fcdde2459542d1290/README.md), which runs in the browser.

## Related formats

- [3D Gaussian splats (SPLAT)](../g/gaussian-splat-splat.md), the simplest form, [SPZ (compressed 3D Gaussian splats)](../s/spz-gaussian-splats.md), [SOG (Spatially Ordered Gaussians)](../s/sog-gaussian-splats.md) and [Lixel CyberColor (LCC, LCC2)](../l/lcc-xgrids-gaussian-splats.md) hold the same kind of scene.
- [PlayCanvas compressed PLY (3D Gaussian splats)](../p/playcanvas-compressed-ply.md) and [PLY Polygon File Format](../p/ply-polygon-file-format.md): the forms with a text header.

## Technical specification

All numbers are stored low byte first.

**Main header**, 4096 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | major version, 0 |
| 1 | 1 | minor version, 1 or more |
| 4 | 4 | number of section headers in the file |
| 8 | 4 | number of sections in use |
| 12 | 4 | number of splats there is room for |
| 16 | 4 | number of splats |
| 20 | 2 | compression level 0, 1 or 2 |
| 24 | 12 | centre of the scene, three floats |
| 36 | 4 | lowest value of the harmonics (float); 0 stands for -1.5 |
| 40 | 4 | highest value of the harmonics (float); 0 stands for 1.5 |

**Section headers** follow, 1024 bytes each:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of splats |
| 4 | 4 | number of splats there is room for |
| 8 | 4 | number of splats in a full bucket |
| 12 | 4 | number of buckets |
| 16 | 4 | edge length of a bucket's cube (float) |
| 20 | 2 | bytes stored for each bucket |
| 24 | 4 | range of the positions; 0 stands for the default of the level (1 at level 0, otherwise 32767) |
| 32 | 4 | number of full buckets |
| 36 | 4 | number of buckets that are not full |
| 40 | 2 | degree of the harmonics |

**Section data** follow after the last section header, one section after the other: a 32-bit count for each bucket that is not full, then the buckets (the centre as three floats), then the splats. The room for the splats is the size of one splat times the number at offset 4, not the number at offset 0. The full buckets come first; their splats are counted off by the number at offset 8, and those of the other buckets by the list of counts.

**One splat:**

| Part | Level 0 | Levels 1 and 2 |
|---|---|---|
| position | three floats | three 16-bit numbers |
| size along the three axes | three floats | three 16-bit floats |
| rotation, real part first | four floats | four 16-bit floats |
| red, green, blue, opacity | four bytes | four bytes |
| harmonics | floats | 16-bit floats at level 1, bytes at level 2 |

- **Position at levels 1 and 2:** `(number - range) * edge / 2 / range`, plus the centre of the bucket.
- **Size:** the plain value, not its logarithm.
- **Harmonics:** none at degree 0, 9 values at degree 1, 24 at degree 2. The first nine are three for red, three for green and three for blue; the next fifteen are five for each colour. A byte `b` at level 2 means `low + b / 255 * (high - low)`, with the limits of the main header.

So a splat takes 44, 80 or 140 bytes at level 0, then 24, 42 or 72 at level 1, and 24, 33 or 48 at level 2.

## Open questions and notes

- SplatTransform counts the splats of a section with the number at offset 0. The viewer's own reader ignores that number and works with the one at offset 4.
- SplatTransform also has code for degree 3, with a remark that it is probably not used. The viewer has no size for it.
- The remark in SplatTransform that names another person as the format's author was not followed; the layout is defined in mkkellogg's viewer.
- Still to find: date of the first version with this layout

## Sources

- Date: no source
- [SplatBuffer.js](https://github.com/mkkellogg/GaussianSplats3D/blob/eb2fc4593e3ea5e75388296fcdde2459542d1290/src/loaders/SplatBuffer.js)
- [read-ksplat.ts](https://github.com/playcanvas/splat-transform/blob/f880c5c18bb10cc8dadbf2947d62ba9c40a3a6d9/src/lib/readers/read-ksplat.ts)
