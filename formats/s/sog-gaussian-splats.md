---
id: sog-gaussian-splats
name: "SOG (Spatially Ordered Gaussians)"
also_known_as: ["Spatially Ordered Gaussians", ".sog", "Streamed SOG", "lod-meta.json"]
kinds: ["3D model or scene"]
extensions: ["sog", "json", "webp"]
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

# SOG (Spatially Ordered Gaussians)

Stores a cloud of Gaussian splats as ordinary pictures. Each pixel belongs to one splat, and each picture holds one property, such as size or colour. A JSON file explains how the pixel values are to be read. The format is meant for web pages, where a graphics card can use the pictures almost directly.

## How to recognise it

A folder with `meta.json` and pictures named `means_l.webp`, `means_u.webp`, `scales.webp`, `quats.webp` and `sh0.webp`, or a ZIP archive with the ending `.sog` that holds these files at the top. `meta.json` has the entries `means`, `scales`, `quats` and `sh0`.

## Versions and variants

| Version | Difference |
|---|---|
| none given | oldest form; sizes, colours and harmonics are spread evenly between a lowest and a highest value |
| 2 | lists of 256 values ("codebooks") for sizes, colours and harmonics |
| 3 | rotation in three bytes; opacity above 1; a fourth band of harmonics; free extra data |

**Streamed SOG** cuts a large scene into many SOG folders at several levels of detail. Its index is always called `lod-meta.json`.

## What opens it

| Program | What it does |
|---|---|
| [SplatTransform](https://github.com/playcanvas/splat-transform/blob/f880c5c18bb10cc8dadbf2947d62ba9c40a3a6d9/src/lib/readers/read-sog.ts) (TypeScript, partly written with the help of AI) | reads all versions, writes SOG and Streamed SOG |
| [PlayCanvas engine](https://developer.playcanvas.com/user-manual/gaussian-splatting/formats/) (JavaScript) | shows them in the browser |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The SOG format](https://developer.playcanvas.com/user-manual/gaussian-splatting/formats/sog/): specification of version 3, with the changes since version 2
- [The Streamed SOG format](https://developer.playcanvas.com/user-manual/gaussian-splatting/formats/streamed-sog/): specification of the index

## Samples

None recorded yet.

## Original software

[SplatTransform](https://github.com/playcanvas/splat-transform/blob/f880c5c18bb10cc8dadbf2947d62ba9c40a3a6d9/src/lib/writers/write-sog.ts), free.

## Related formats

- The pictures are normally lossless [WebP](../w/webp.md) files.
- [3D Gaussian splats (SPLAT)](../g/gaussian-splat-splat.md), [3D Gaussian splats (KSPLAT)](../k/ksplat-gaussian-splats.md), [SPZ (compressed 3D Gaussian splats)](../s/spz-gaussian-splats.md), [PlayCanvas compressed PLY (3D Gaussian splats)](../p/playcanvas-compressed-ply.md): other forms of the same data.
- [Lixel CyberColor (LCC, LCC2)](../l/lcc-xgrids-gaussian-splats.md): version 2 of that format keeps its splats in SOG files.

## Technical specification

**Pixels:** splat `i` is at column `i mod width` and row `i / width`, counted from the top left. Pixels after the last splat are ignored. The values are used as they are, without correction of brightness.

**Version 3** (`count` in `meta.json` is the number of splats):

| Picture | Channels | Meaning |
|---|---|---|
| `means_l`, `means_u` | red, green, blue | low and high byte of x, y, z |
| `scales` | red, green, blue | place in the list `scales.codebook`; the list holds natural logarithms |
| `quats` | red, green, blue | rotation |
| `sh0` | red, green, blue | place in the list `sh0.codebook`, the first harmonic of each colour |
| `sh0` | alpha | opacity, `(byte / 204)` squared |
| `shN_labels` | red, green, blue | number of a set of harmonics, low byte first |
| `shN_centroids` | red, green, blue | the sets: places in the list `shN.codebook` |

- **Position:** the 16-bit number divided by 65535 leads from `means.mins` to `means.maxs`. The result `n` is a logarithm with a sign: the position is `sign(n) * (exp(|n|) - 1)`.
- **Rotation:** each byte gives `(byte - 128) / 127`. These three numbers `p` have the length `r`. The real part of the quaternion is `cos(r * pi / 2)`, and the others are `p * sin(r * pi / 2) / r`.
- **Harmonics:** the picture with the sets has 64 sets in each row, and each set takes 3, 8, 15 or 24 pixels for 1, 2, 3 or 4 bands. The three channels are the three colours.
- **Colour to show:** `0.5 + 0.28209479177387814 * value`.
- **Extra data:** pictures `blind_0.webp` and so on hold up to four bytes for each splat. `meta.json` names their fields with the types `u8`, `u16`, `u24`, `u32`, `f16`, `f32`, `unorm8` and `unorm16`.

**Version 2** differs so: opacity is `byte / 255`, the number of a set has 16 bits, and there are at most three bands. The rotation has four bytes. The alpha byte is 252, 253, 254 or 255 and tells which of the parts w, x, y, z is the largest and left out. The other three, in this order, are `(byte / 255 * 2 - 1) / sqrt(2)`; the left-out part follows from the length 1.

**The oldest form** has the rotation and position of version 2. The number of splats is the first number of `means.shape`. Sizes run evenly from `scales.mins` to `scales.maxs`, colours from `sh0.mins` to `sh0.maxs`. The fourth pair of numbers there is for the opacity, stored before the function `1 / (1 + exp(-x))`.

**Index of Streamed SOG:** `count` and `counts` (all splats, and those of each level), `lodLevels`, `filenames` (the `meta.json` of each part), `environment` (an optional part for the far surroundings) and `tree`. A node of the tree has `bound` with `min` and `max`, and either two `children` or `lods`. In `lods`, each level (0 is the finest) has `file`, `offset` and `count`: the number of the part, the first splat in it and how many follow.

## Open questions and notes

- An encoder must keep the colours of pixels with alpha 0, which many leave out, or data are lost.
- By the specification, some browsers multiply colours by alpha when they open a picture. This is why most data stay out of the alpha channel.
- The text for version 2 was not opened; its layout is given here after the list of changes and the reader. No second reader made by somebody else was looked at.

## Sources

- Date: no source
- [The SOG format](https://developer.playcanvas.com/user-manual/gaussian-splatting/formats/sog/)
- [The Streamed SOG format](https://developer.playcanvas.com/user-manual/gaussian-splatting/formats/streamed-sog/)
- [read-sog.ts](https://github.com/playcanvas/splat-transform/blob/f880c5c18bb10cc8dadbf2947d62ba9c40a3a6d9/src/lib/readers/read-sog.ts)
- [read-sog-v1.ts](https://github.com/playcanvas/splat-transform/blob/f880c5c18bb10cc8dadbf2947d62ba9c40a3a6d9/src/lib/readers/read-sog-v1.ts)
- [quat-expmap.ts](https://github.com/playcanvas/splat-transform/blob/f880c5c18bb10cc8dadbf2947d62ba9c40a3a6d9/src/lib/utils/quat-expmap.ts)
- [opacity.ts](https://github.com/playcanvas/splat-transform/blob/f880c5c18bb10cc8dadbf2947d62ba9c40a3a6d9/src/lib/utils/opacity.ts)
