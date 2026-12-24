---
id: 3d-tiles
name: "3D Tiles tile files"
also_known_as: ["Batched 3D Model", "Instanced 3D Model", "3D Tiles point cloud", "3D Tiles composite", "b3dm", "i3dm", "pnts", "cmpt"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["b3dm", "i3dm", "pnts", "cmpt"]
mime_types: []
platforms: ["independent"]
developers: ["Cesium"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["first release"]
---

# 3D Tiles tile files

3D Tiles is a way to send very large landscapes, city models and scans over the web in pieces. A file `tileset.json` describes how the pieces fit together, and each piece is a file of its own. Four kinds of such files belong to version 1.0. Version 1.1 gave them up: a tile is now simply a [glTF](../g/gltf.md) file.

## How to recognise it

The first four bytes are `b3dm`, `i3dm`, `pnts` or `cmpt`, followed by the version number 1.

## Versions and variants

| Ending | Content |
|---|---|
| `.b3dm` | Batched 3D Model: a glTF model in which many things, such as houses, are joined, each with its own number |
| `.i3dm` | Instanced 3D Model: one glTF model that is shown in many places, such as a tree |
| `.pnts` | point cloud |
| `.cmpt` | composite: several tiles one after the other |

## What opens it

| Program | What it does |
|---|---|
| CesiumJS | shows tilesets in the browser |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The specification, by Cesium: [Batched 3D Model](https://github.com/CesiumGS/3d-tiles/blob/b4eedf8fa441beb7360d25d30903a6672cff5f1e/specification/TileFormats/Batched3DModel/README.adoc), [Instanced 3D Model](https://github.com/CesiumGS/3d-tiles/blob/b4eedf8fa441beb7360d25d30903a6672cff5f1e/specification/TileFormats/Instanced3DModel/README.adoc), [Point Cloud](https://github.com/CesiumGS/3d-tiles/blob/b4eedf8fa441beb7360d25d30903a6672cff5f1e/specification/TileFormats/PointCloud/README.adoc) and [Composite](https://github.com/CesiumGS/3d-tiles/blob/b4eedf8fa441beb7360d25d30903a6672cff5f1e/specification/TileFormats/Composite/README.adoc)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [glTF](../g/gltf.md) holds the models inside the tiles.

## Technical specification

All numbers are little-endian. The first three kinds begin in the same way:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `b3dm`, `i3dm` or `pnts` |
| 4 | 4 | version, 1 |
| 8 | 4 | length of the tile |
| 12 | 4 | length of the JSON text of the feature table |
| 16 | 4 | length of the binary data of the feature table |
| 20 | 4 | length of the JSON text of the batch table |
| 24 | 4 | length of the binary data of the batch table |

`i3dm` has one more number: 0 if the model is named by its address, 1 if it is contained in the tile.

Then follow the four parts in that order and, in `b3dm` and `i3dm`, the glTF model or its address. The model begins at a multiple of 8 bytes, and the length of the tile is a multiple of 8.

The **feature table** has the places, numbers and colours of the things in the tile. The JSON text has the plain values or the place of the values in the binary data. The **batch table** has any further facts, such as the height or the name of a house.

| Kind | Important values in the feature table |
|---|---|
| `b3dm` | `BATCH_LENGTH`, the number of things. Each corner of the model carries the number of its thing in an attribute `batchId` |
| `i3dm` | `INSTANCES_LENGTH`, `POSITION` or `POSITION_QUANTIZED`, `NORMAL_UP`, `NORMAL_RIGHT`, `SCALE` |
| `pnts` | `POINTS_LENGTH`, `POSITION` or `POSITION_QUANTIZED`, `RGB`, `RGBA` or `RGB565`, `NORMAL` |

`POSITION` is three 32-bit floats. With `RTC_CENTER` they count from a common centre. `POSITION_QUANTIZED` is three 16-bit numbers inside a box given by `QUANTIZED_VOLUME_OFFSET` and `QUANTIZED_VOLUME_SCALE`.

A tileset has Z upwards. The model in a tile has Y upwards as in glTF and is turned when it is loaded.

A **composite** has `cmpt`, the version, the length and the number of tiles (4 bytes each) and then the tiles.

## Open questions and notes

- Only the specification was read. The code of a reader was not compared.

## Sources

- [Batched 3D Model](https://github.com/CesiumGS/3d-tiles/blob/b4eedf8fa441beb7360d25d30903a6672cff5f1e/specification/TileFormats/Batched3DModel/README.adoc)
- [Instanced 3D Model](https://github.com/CesiumGS/3d-tiles/blob/b4eedf8fa441beb7360d25d30903a6672cff5f1e/specification/TileFormats/Instanced3DModel/README.adoc)
- [Point Cloud](https://github.com/CesiumGS/3d-tiles/blob/b4eedf8fa441beb7360d25d30903a6672cff5f1e/specification/TileFormats/PointCloud/README.adoc)
- [Composite](https://github.com/CesiumGS/3d-tiles/blob/b4eedf8fa441beb7360d25d30903a6672cff5f1e/specification/TileFormats/Composite/README.adoc)
