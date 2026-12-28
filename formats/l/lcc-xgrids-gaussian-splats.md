---
id: lcc-xgrids-gaussian-splats
name: "Lixel CyberColor (LCC, LCC2)"
also_known_as: ["LCC", "LCC2", "XGRIDS LCC", "Collision.lci"]
kinds: ["3D model or scene"]
extensions: ["lcc", "lcc2", "lci", "bin"]
mime_types: []
platforms: ["Windows", "Web"]
developers: ["XGRIDS"]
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
needs: ["date", "original software", "documentation", "samples"]
---

# Lixel CyberColor (LCC, LCC2)

Format of the company XGRIDS, which makes hand-held laser scanners, for large scenes of Gaussian splats. The ground is divided into rectangles, and each rectangle is stored at several levels of detail. A viewer loads only the rectangles and levels it needs.

## How to recognise it

- **LCC:** a folder with a JSON file with the ending `.lcc` and the files `index.bin` and `data.bin`. The JSON has entries such as `totalSplats`, `totalLevel`, `cellLengthX` and `attributes`.
- **LCC2:** a JSON file with the ending `.lcc2` and a folder of `.sog` or `.spz` files.
- **LCI:** the first 32-bit number is `6C6C6F63` hexadecimal, so the file begins with the letters `coll`.

## Versions and variants

**LCC** has the kinds "Portable" (colours only) and "Quality" (with harmonics up to degree 3). **LCC2** keeps the splats in files of other formats and adds a tree. SplatTransform knows two sets of names in LCC2 files, an older and a newer.

## What opens it

| Program | What it does |
|---|---|
| [SplatTransform](https://github.com/playcanvas/splat-transform/blob/f880c5c18bb10cc8dadbf2947d62ba9c40a3a6d9/src/lib/readers/read-lcc.ts) (TypeScript, partly written with the help of AI) | reads LCC and LCC2 |
| [PlayCanvas engine](https://developer.playcanvas.com/user-manual/gaussian-splatting/formats/lcc2/) (JavaScript) | shows LCC2 scenes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LCC white paper](https://github.com/xgrids/LCCWhitepaper/blob/b38c2eb31be24e4220f23c69c4a0f3306356920e/README.md) by XGRIDS; it comes with a licence that asks for a credit line in programs that use the format
- [LCC2 in the PlayCanvas manual](https://developer.playcanvas.com/user-manual/gaussian-splatting/formats/lcc2/)

## Samples

None recorded yet.

## Original software

The maker's programs are LCC Studio, LCC Scene Editor, LCC Model Editor and LCC Viewer, as [Radiance Fields](https://radiancefields.com/xgrids/lcc-studio) tells. No copy was found on archive.org. The maker's own site was not looked at, because it refuses automated readers. The maker's [Unity SDK](https://github.com/xgrids/LCC-Unity-SDK/tree/50983abbf6d6030292e034f48cfc7e689bca61ce) is on GitHub.

## Related formats

- [SOG (Spatially Ordered Gaussians)](../s/sog-gaussian-splats.md) and [SPZ (compressed 3D Gaussian splats)](../s/spz-gaussian-splats.md): the formats inside an LCC2 scene.
- [3D Gaussian splats (SPLAT)](../g/gaussian-splat-splat.md) and [3D Gaussian splats (KSPLAT)](../k/ksplat-gaussian-splats.md): simpler forms for smaller scenes.

## Technical specification

All binary numbers are stored low byte first.

**The `.lcc` file** is JSON. Among its entries are the number of splats in all and for each level (`splats`, finest first), the size of a rectangle in metres (`cellLengthX`, `cellLengthY`), the size of a record of the index (`indexDataSize`), a box round the scene, a shift and scale, the EPSG number of a map projection, and `fileType`. `attributes` is a list of lowest and highest values for `scale`, `shcoef`, `envscale`, `envshcoef` and others.

**`index.bin`** has one record for each rectangle: its column and row (16 bits each), then for each level the number of splats (32 bits), the offset in `data.bin` (64 bits) and the number of bytes (32 bits). The first rectangle begins at the lowest corner of the box.

**`data.bin`** has 32 bytes for each splat:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | position, three floats |
| 12 | 4 | red, green, blue, opacity |
| 16 | 6 | size along the three axes, 16 bits each, from the lowest to the highest value of `scale` |
| 22 | 4 | rotation |
| 26 | 6 | direction, three 16-bit numbers |

- **Rotation:** a 32-bit number with three fields of 10 bits from the lowest bit up, and the top two bits. A field `f` means `f / 1023 * sqrt(2) - sqrt(1/2)`. The top bits tell which of the parts x, y, z, w is left out; the fields are the others in this order. The left-out part follows from the length 1.
- **Size:** the plain value, not its logarithm.

**`shcoef.bin`** has 64 bytes for each splat, at twice the offset in `data.bin`: fifteen 32-bit numbers and four unused bytes. Each number holds one harmonic: red in the lowest 11 bits, green in the next 10, blue in the top 11. The values lead from the lowest to the highest value of `shcoef`.

**`environment.bin`** holds the far surroundings: 32 bytes for each splat as above, followed directly by the 64 bytes of harmonics if the scene has them. The limits are those with `env` before the name.

**`collision.lci`** is a mesh for collisions. After the mark come the version (2), the length of the header, two corners of the box (six floats), the two edge lengths of a rectangle and the number of meshes at offset 44. A record of 40 bytes for each mesh follows:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | column and row |
| 8 | 8 | offset of the mesh |
| 16 | 8 | its length |
| 24 | 4 | number of points |
| 28 | 4 | number of triangles |
| 32 | 4 | length of the search tree; 0 in version 1 |
| 36 | 4 | reserved |

A mesh is the points (three floats each), the triangles (three 32-bit numbers each, counted from 0), 16 reserved bytes and the search tree. A node of the tree has 32 bytes: a box (six floats), a 32-bit number, two 16-bit numbers. If the last one is `FFFF`, the node is a leaf, and the other two are the first triangle and how many there are. Otherwise they are the place of the right child, in units of four bytes from the start of the tree, and the axis of the cut (0 to 2). The left child follows directly after its parent.

**The `.lcc2` file** is JSON with `totalSplats`, `lodSplats`, `totalLevels`, `splatType` (`.sog` or `.spz`) and `root`. The root lists the files in `splatFiles`. Every node has `child` and `data`; the entry `3dgs` in `data` gives the number of a file as `name`, and with `start` and `count` the part of it that belongs to the node. An entry `env` names the file with the surroundings. The nodes directly below the root are the coarsest level.

## Open questions and notes

- In the white paper, the table for `data.bin` and those for the collision file are pictures; they were read from the pictures.
- The white paper gives no place for the unused bytes of the harmonics. Its sample code and SplatTransform both use the first 60 of the 64 bytes.
- SplatTransform reads column and row as signed numbers; the white paper calls the pair one unsigned 32-bit number.
- The white paper says that the left child is found by the order of the nodes ("preorder") and doesn't give it a field.
- XGRIDS also publishes software kits for viewers; they were not opened.
- Still to find: the program that writes it
- Still to find: a description of LCC2 by its maker

## Sources

- Date: no source
- [LCC white paper](https://github.com/xgrids/LCCWhitepaper/blob/b38c2eb31be24e4220f23c69c4a0f3306356920e/README.md)
- [read-lcc.ts](https://github.com/playcanvas/splat-transform/blob/f880c5c18bb10cc8dadbf2947d62ba9c40a3a6d9/src/lib/readers/read-lcc.ts)
- [read-lcc2.ts](https://github.com/playcanvas/splat-transform/blob/f880c5c18bb10cc8dadbf2947d62ba9c40a3a6d9/src/lib/readers/read-lcc2.ts)
- [LCC2 in the PlayCanvas manual](https://developer.playcanvas.com/user-manual/gaussian-splatting/formats/lcc2/)
