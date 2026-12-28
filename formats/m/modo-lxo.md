---
id: modo-lxo
name: "modo scene (LXO)"
also_known_as: ["LXO", "LXOB", "LXPR"]
kinds: ["3D model or scene"]
extensions: ["lxo", "lxp", "lxe", "lxl"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Luxology"]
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
needs: ["date"]
---

# modo scene (LXO)

Scene format of modo, a program for modelling, animation and rendering by Luxology, later sold by The Foundry. It grew out of the object format of LightWave 3D ([LightWave object](../l/lightwave-object.md)): several of its chunks are the same, but an LXO file also holds the whole scene with cameras, lights, materials and their movements.

## How to recognise it

The file is an IFF file: it begins with `FORM`, the length in 4 bytes with the high byte first, and the type `LXOB`.

## Versions and variants

| Type | Ending | Contents |
|---|---|---|
| `LXOB` | lxo | scene |
| `LXPR` | lxp | assembly |
| `LXPE` | lxe | environment |
| `LXPM` | lxl | item, such as a mesh or a material |

The last three are presets, that is parts to be put into other scenes. The table comes from the documentation of lxoxide, a reader made by a third party. The maker's document knows `LXPR` as the type of presets.

## What opens it

| Program | What it does |
|---|---|
| modo | the original program |
| lxoxide | library in Rust that reads the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- LXO File Format Specification, version 4.2, by Luxology, as kept in the lxoxide repository: [lxo_format_spec.md](https://github.com/rondreas/lxoxide/blob/9d214bfcd8ec98fc781aa41495c23ebc3d5b1bd5/docs/lxo_format_spec.md)
- lxoxide, with the types of the presets: [README.md](https://github.com/rondreas/lxoxide/blob/9d214bfcd8ec98fc781aa41495c23ebc3d5b1bd5/README.md)

## Samples

- [assimp: `CrazyEngine.lxo` and `sphereWithVertMap.lxo`](https://github.com/assimp/assimp/tree/443680bc3b414fe2044114676067eeb1ee177d17/test/models/LWO/LXOB_Modo)

## Original software

- [MODO 601](https://archive.org/details/modo_601.7z) (Luxology, Windows)
- [Modo 10.2 to 17.1](https://archive.org/details/foundry-modo) (Foundry, Windows, macOS and Linux): a collection of retired versions

None of them was opened for this page.

## Related formats

- [LightWave object](../l/lightwave-object.md): the format it was built on

## Technical specification

All numbers have the high byte first.

**Chunks.** After the type come chunks: a name of 4 letters, the length (4 bytes), the data, and a zero byte if the length is odd. Sub-chunks inside a chunk have a length of 2 bytes. A chunk that others refer to stands before them.

**Data types.** A text ends with a zero byte and is filled up to an even length. An index of a corner point takes 2 bytes if it is below 65,280 (hexadecimal `FF00`); larger ones take 4 bytes, of which the first is `FF` and is dropped.

| Chunk | Contents |
|---|---|
| `VRSN` | version of the format (two numbers) and name of the program |
| `CHNM` | names of channels, to which other chunks refer by number |
| `TAGS` | names of materials and parts |
| `LAYR` | start of a mesh: index, flags, pivot, name, parent, subdivision and curve settings, reference to an item |
| `PNTS` | corner points, 3 floating-point numbers each |
| `POLS` | polygons of one kind: `FACE`, `CURV`, `BEZR`, `SUBD`, `SPCH` or `TEXT` |
| `PTAG` | material or part of each polygon |
| `VMAP` | values for corner points, such as texture coordinates or weights: kind, dimension, name, then index and values |
| `VMAD` | the same, but for one corner of one polygon |
| `VMED` | values for edges, given by their two ends |
| `ENVL` | curve of an animated value with keys and their tangents |
| `ITEM` | an item of the scene: its type, name and number, and sub-chunks with links and channel values |
| `ACTN` | an action: a set of values for the channels of the items |
| `3GRP`, `3SRF`, `VRTS`, `TRIS`, `VVEC`, `TTGS` | fixed triangle meshes, with indices of 4 bytes |
| `PRVW` | preview picture: width and height (2 bytes each), kind of pixels, and whether it is stored plainly or as [PNG](../p/png.md) |
| `AUTH`, `(c) `, `ANNO` | author, copyright, remark |

## Open questions and notes

- The specification itself says that modo 202 wrote version 1.1. Later releases of modo have added more; this was not followed up.
- When the first version came out was not found in the sources opened here.
- The specification was read as a copy in a third party's repository. According to its README the text was taken from a handbook of modo.

## Sources

- [lxo_format_spec.md](https://github.com/rondreas/lxoxide/blob/9d214bfcd8ec98fc781aa41495c23ebc3d5b1bd5/docs/lxo_format_spec.md)
- [README.md](https://github.com/rondreas/lxoxide/blob/9d214bfcd8ec98fc781aa41495c23ebc3d5b1bd5/README.md)
