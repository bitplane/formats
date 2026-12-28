---
id: forgelight-dme
name: "ForgeLight model (DME)"
also_known_as: ["DME", "DMOD", "DMA", "DMAT"]
kinds: ["3D model or scene"]
extensions: ["dme", "dma", "dsk"]
mime_types: []
platforms: ["Windows", "PlayStation 4"]
developers: ["Sony Online Entertainment"]
first_released: "<=2012"
date_basis: "sourced limit: the year of the game"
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

# ForgeLight model (DME)

The models of the ForgeLight engine of Sony Online Entertainment, later Daybreak Games. PlanetSide 2 (2012) uses them, and Free Realms (2009) is named as another user. A file holds the textures' names, the materials, and meshes with the bones they hang on. The arrangement of a vertex is not in the file: it follows from the material, and the game has a list of materials in XML.

## How to recognise it

- The text `DMOD` at 0, then the version 4 (32 bits, little-endian).
- The text `DMAT` at 12. The same block of materials alone, starting with `DMAT`, is a DMA file.

## Versions and variants

- **DME:** the model.
- **DMA:** only the textures and materials.
- **DSK:** the skeleton. Neither reader opens it, so its layout is not known here.

## What opens it

| Program | What it does |
|---|---|
| [ps2ls](https://github.com/RoyAwesome/ps2ls) | viewer and exporter for PlanetSide 2 in C# |
| [forgelight-dme](https://github.com/psemu/forgelight-dme) | library and converter in JavaScript |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Model.cs](https://github.com/RoyAwesome/ps2ls/blob/23fc87164f3fe4fd2819a20db33da53c174310f1/PS2LS/ps2ls/Assets/Dme/Model.cs), [Mesh.cs](https://github.com/RoyAwesome/ps2ls/blob/23fc87164f3fe4fd2819a20db33da53c174310f1/PS2LS/ps2ls/Assets/Dme/Mesh.cs) and [BoneMap.cs](https://github.com/RoyAwesome/ps2ls/blob/23fc87164f3fe4fd2819a20db33da53c174310f1/PS2LS/ps2ls/Assets/Dme/BoneMap.cs) in ps2ls.
- [Dma.cs](https://github.com/RoyAwesome/ps2ls/blob/23fc87164f3fe4fd2819a20db33da53c174310f1/PS2LS/ps2ls/Assets/Dma/Dma.cs) and [Material.cs](https://github.com/RoyAwesome/ps2ls/blob/23fc87164f3fe4fd2819a20db33da53c174310f1/PS2LS/ps2ls/Assets/Dma/Material.cs) in ps2ls: the materials.
- [dme.js](https://github.com/psemu/forgelight-dme/blob/9dde12f19a65bf59ffb8389077ee8ebd3c667eab/dme.js) in forgelight-dme: reads and writes the format.
- No description by the maker was found.

## Samples

None recorded yet.

## Original software

- [PlanetSide 2, beta of 8 September 2012](https://archive.org/details/planetside-2-beta-09082012-game-backup): the installed game; its data are in files such as `Assets_000.pack` (102,987,821 bytes)
- [PlanetSide 2, DVD](https://archive.org/details/planetside-2-dvd_202105): 14 June 2013, disc image
- [PlanetSide 2 on Steam](https://store.steampowered.com/app/218230/): free, for Windows

The files are not visible in the file lists.

## Related formats

None known.

## Technical specification

All numbers are little-endian. Those without a note have 32 bits; "float" is a 32-bit floating-point number.

### File

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `DMOD` |
| 4 | 4 | version, 4 |
| 8 | 4 | length of the block of materials |
| 12 | … | block of materials (DMAT) |
|  | 24 | least x, y, z, then greatest x, y, z of the model; floats |
|  | 4 | number of meshes |
|  | … | the meshes |
|  | …  | the draw calls and the bone map |

### Block of materials

| Size | Meaning |
|---|---|
| 4 | `DMAT` |
| 4 | version, 1 |
| 4 | length of the names |
| … | names of the texture files, each ended by a zero byte |
| 4 | number of materials |
| … | the materials |

Each material has a hash of its name, the length of the rest, the hash of its definition, and the number of parameters. A parameter has a hash of its name, a class, a type, the length of its value, and the value. The class and the type are numbers from Direct3D 9: class 0 is a single number, 1 a vector, 4 an object; type 3 is a float, 5 to 9 are textures. For a texture the value is a hash of the file name.

### Mesh

| Size | Meaning |
|---|---|
| 4 | first draw call; ps2ls takes it as the number of the material |
| 4 | number of draw calls |
| 4 | number of bones |
| 4 | not known |
| 4 | number of vertex streams |
| 4 | size of an index, 2 or 4 bytes |
| 4 | number of indices |
| 4 | number of vertices |
| … | the streams: each has the bytes per vertex (32 bits), then the data of all vertices |
| … | indices, three per triangle |

The definition of the material names an input layout, which says what is in each stream: for example a position as three floats, a normal or tangent as four bytes (0 to 255 for -1 to 1), a texture coordinate as two 16-bit floating-point numbers, four bone numbers as bytes. The first stream of a mesh usually starts with the position.

### Draw calls and bones

First the number of draw calls, then 36 bytes for each: a number not known, first entry in the bone map, number of entries, a number called "delta", a number not known, first vertex, number of vertices, first index, number of indices.

Then the number of entries in the bone map, and four bytes for each: the bone's number in the draw call and its number in the whole skeleton, 16 bits each.

## Open questions and notes

- The two readers share names of fields and are probably not independent of each other. The names of the first three fields of a mesh come from the later one, forgelight-dme.
- ps2ls and forgelight-dme were written for PlanetSide 2 and accept only version 4. Whether Free Realms' files have the same layout was not checked.

## Sources

- Date: <https://en.wikipedia.org/wiki/PlanetSide_2>
- [Free Realms](https://en.wikipedia.org/wiki/Free_Realms) at Wikipedia
- [Model.cs](https://github.com/RoyAwesome/ps2ls/blob/23fc87164f3fe4fd2819a20db33da53c174310f1/PS2LS/ps2ls/Assets/Dme/Model.cs)
- [Mesh.cs](https://github.com/RoyAwesome/ps2ls/blob/23fc87164f3fe4fd2819a20db33da53c174310f1/PS2LS/ps2ls/Assets/Dme/Mesh.cs)
- [BoneMap.cs](https://github.com/RoyAwesome/ps2ls/blob/23fc87164f3fe4fd2819a20db33da53c174310f1/PS2LS/ps2ls/Assets/Dme/BoneMap.cs)
- [Dma.cs](https://github.com/RoyAwesome/ps2ls/blob/23fc87164f3fe4fd2819a20db33da53c174310f1/PS2LS/ps2ls/Assets/Dma/Dma.cs)
- [Material.cs](https://github.com/RoyAwesome/ps2ls/blob/23fc87164f3fe4fd2819a20db33da53c174310f1/PS2LS/ps2ls/Assets/Dma/Material.cs)
- [dme.js](https://github.com/psemu/forgelight-dme/blob/9dde12f19a65bf59ffb8389077ee8ebd3c667eab/dme.js)
