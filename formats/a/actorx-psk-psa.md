---
id: actorx-psk-psa
name: "ActorX skeletal mesh and animation (PSK, PSA)"
also_known_as: ["Unreal Engine skeletal mesh", "PSKX"]
kinds: ["3D model or scene", "animation"]
extensions: ["psk", "psa", "pskx"]
mime_types: []
platforms: ["Windows"]
developers: ["Epic Games"]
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
needs: ["samples", "original software"]
---

# ActorX skeletal mesh and animation (PSK, PSA)

ActorX is Epic's exporter that took figures and their movements from 3D programs into the Unreal Engine. A `.psk` file holds the figure with its skeleton, a `.psa` file the movements. Programs that take models out of finished Unreal games write the same files.

## How to recognise it

A PSK file begins with the text `ACTRHEAD`, a PSA file with `ANIMHEAD`. Each stands in a field of 20 bytes.

## Versions and variants

| Ending | Contents |
|---|---|
| `.psk` | mesh and skeleton |
| `.psa` | animations for a skeleton |
| `.pskx` | an extension by the author of UE Viewer, for meshes without a skeleton or with more than 65,536 points |

## What opens it

| Program | What it does |
|---|---|
| UE Viewer (umodel) | writes all three; its source is public |
| DarkPlaces | reads PSK and PSA in games based on Quake |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [UE Viewer: the structures](https://github.com/gildor2/UEViewer/blob/a0bfb468d42be831b126632fd8a0ae6b3614f981/Exporters/Psk.h)
- [UE Viewer: the code that writes the files](https://github.com/gildor2/UEViewer/blob/a0bfb468d42be831b126632fd8a0ae6b3614f981/Exporters/ExportPsk.cpp)
- [DarkPlaces: its own list of the structures](https://github.com/DarkPlacesEngine/DarkPlaces/blob/6d754e4372fea51fd97689231ecd2ebcbb4c9ad7/model_psk.h)
- [UE Viewer: questions and answers](https://www.gildor.org/projects/umodel/faq)

## Samples

None recorded yet.

## Original software

[UE Viewer](https://www.gildor.org/projects/umodel/faq) is free.

## Related formats

- [Unreal vertex mesh (_d.3d, _a.3d)](../u/unreal-vertex-mesh.md): the older models of Unreal, without a skeleton

## Technical specification

All numbers are little-endian. The file is a row of chunks. Each begins with the same header:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 20 | name of the chunk, filled with zero bytes |
| 20 | 4 | version number. UE Viewer knows 1999801 and 2003321 and writes 20100422. DarkPlaces notes 1999801 for PSK and 46 for PSA. |
| 24 | 4 | size of one entry |
| 28 | 4 | number of entries |

### Chunks of a mesh

| Name | Size of an entry | Meaning |
|---|---|---|
| `ACTRHEAD` | 0 | start of the file |
| `PNTS0000` | 12 | points, three floats each |
| `VTXW0000` | 16 | corners: a point with a texture coordinate |
| `FACE0000` | 12 | triangles |
| `FACE3200` | 18 | triangles with 32-bit corner numbers, in PSKX |
| `MATT0000` | 88 | materials; the name has 64 bytes |
| `REFSKELT` | 120 | bones |
| `RAWWEIGHTS` | 12 | a weight (float), a point and a bone |
| `VERTEXCOLOR` | 4 | colours, an extension of UE Viewer |
| `EXTRAUVS0` and on | 8 | more texture coordinates, an extension of UE Viewer |

A corner:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of the point. If there are at most 65,536 points, only the lower 16 bits count. The others can be rubbish. |
| 4 | 8 | texture coordinate, two floats |
| 12 | 1 | number of the material |
| 13 | 3 | not used |

A triangle in `FACE0000` is three 16-bit corner numbers, the material number, a second material number and 32 bits of smoothing groups.

A bone:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 64 | name |
| 64 | 4 | flags |
| 68 | 4 | number of children |
| 72 | 4 | number of the parent; the first bone has 0 |
| 76 | 16 | rotation as a quaternion, in the order x, y, z, w |
| 92 | 12 | position, three floats |
| 104 | 4 | length |
| 108 | 12 | size, three floats |

### Chunks of an animation

| Name | Size of an entry | Meaning |
|---|---|---|
| `ANIMHEAD` | 0 | start of the file |
| `BONENAMES` | 120 | bones, as above |
| `ANIMINFO` | 168 | one entry for each movement |
| `ANIMKEYS` | 32 | the movements |
| `SCALEKEYS` | 16 | changes of size, in later files |

An entry of `ANIMINFO`:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 64 | name of the movement |
| 64 | 64 | name of its group |
| 128 | 4 | number of bones |
| 132 | 4 | root included |
| 136 | 4 | kind of compression |
| 140 | 4 | number of keys |
| 144 | 4 | reduction, a float |
| 148 | 4 | length, a float |
| 152 | 4 | frames per second, a float |
| 156 | 4 | first bone |
| 160 | 4 | number of the first frame |
| 164 | 4 | number of frames |

A key is a position (three floats), a rotation (x, y, z, w) and a time. The keys of all bones for one frame stand together. So the first key of a frame is its number, counted over the whole file, times the number of bones.

## Open questions and notes

- UE Viewer mirrors the Y axis and swaps two corners of each triangle when it writes a PSK file. Its files and those of ActorX use the opposite direction of the game's own data.
- The original ActorX program wasn't opened for this page.

## Sources

- [UE Viewer: the structures](https://github.com/gildor2/UEViewer/blob/a0bfb468d42be831b126632fd8a0ae6b3614f981/Exporters/Psk.h)
- [UE Viewer: the code that writes the files](https://github.com/gildor2/UEViewer/blob/a0bfb468d42be831b126632fd8a0ae6b3614f981/Exporters/ExportPsk.cpp)
- [DarkPlaces: its own list of the structures](https://github.com/DarkPlacesEngine/DarkPlaces/blob/6d754e4372fea51fd97689231ecd2ebcbb4c9ad7/model_psk.h)
- [UE Viewer: questions and answers](https://www.gildor.org/projects/umodel/faq)
