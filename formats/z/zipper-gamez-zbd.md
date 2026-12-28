---
id: zipper-gamez-zbd
name: "Zipper Interactive game world (gamez.zbd)"
also_known_as: ["GameZ", "planes.zbd"]
kinds: ["3D model or scene"]
extensions: ["zbd"]
mime_types: []
platforms: ["Windows"]
developers: ["Zipper Interactive"]
first_released: "<=1999"
date_basis: "sourced limit: the year of Recoil, one of the games"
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

# Zipper Interactive game world (gamez.zbd)

The file `gamez.zbd` holds a level of the games that Zipper Interactive made around 1999: the list of textures, the materials, the meshes and the tree of nodes that places them. Recoil, MechWarrior 3, its add-on Pirate's Moon and Crimson Skies use it, each with a version of its own. In Crimson Skies the file `planes.zbd` has the same layout.

The ending `.zbd` tells little: the games use it for textures, sounds, scripts and animations as well, all with different contents. The textures have the page [MechWarrior 3 and Recoil ZBD textures](../m/mechwarrior-3-zbd-texture.md).

## How to recognise it

The first four bytes, read as a number with the low byte first, are hexadecimal `02971222`. The next number is the version.

| Version | Game |
|---|---|
| 15 | Recoil |
| 27 | MechWarrior 3 |
| 41 | MechWarrior 3: Pirate's Moon |
| 42 | Crimson Skies |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| mech3ax | takes the files of all four games apart and puts them together again |
| Game Extractor | shows the meshes of Recoil and Crimson Skies |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- mech3ax, a set of tools in Rust; list of the games: [README.md](https://github.com/AaronScottAndrews/mech3ax/blob/1a6242bf08ba6dd5e22d64b85c1b045094425d35/README.md)
- Signature, versions and headers: [common.rs](https://github.com/AaronScottAndrews/mech3ax/blob/1a6242bf08ba6dd5e22d64b85c1b045094425d35/crates/mech3ax-gamez/src/gamez/common.rs), [Recoil](https://github.com/AaronScottAndrews/mech3ax/blob/1a6242bf08ba6dd5e22d64b85c1b045094425d35/crates/mech3ax-gamez/src/gamez/rc/mod.rs), [MechWarrior 3](https://github.com/AaronScottAndrews/mech3ax/blob/1a6242bf08ba6dd5e22d64b85c1b045094425d35/crates/mech3ax-gamez/src/gamez/mw/mod.rs), [Pirate's Moon](https://github.com/AaronScottAndrews/mech3ax/blob/1a6242bf08ba6dd5e22d64b85c1b045094425d35/crates/mech3ax-gamez/src/gamez/pm/mod.rs), [Crimson Skies](https://github.com/AaronScottAndrews/mech3ax/blob/1a6242bf08ba6dd5e22d64b85c1b045094425d35/crates/mech3ax-gamez/src/gamez/cs/mod.rs)
- Meshes: [common part](https://github.com/AaronScottAndrews/mech3ax/blob/1a6242bf08ba6dd5e22d64b85c1b045094425d35/crates/mech3ax-gamez/src/mesh/common.rs), [Recoil](https://github.com/AaronScottAndrews/mech3ax/blob/1a6242bf08ba6dd5e22d64b85c1b045094425d35/crates/mech3ax-gamez/src/mesh/rc.rs), [MechWarrior 3](https://github.com/AaronScottAndrews/mech3ax/blob/1a6242bf08ba6dd5e22d64b85c1b045094425d35/crates/mech3ax-gamez/src/mesh/mw.rs), [the two later games](https://github.com/AaronScottAndrews/mech3ax/blob/1a6242bf08ba6dd5e22d64b85c1b045094425d35/crates/mech3ax-gamez/src/mesh/ng.rs)
- Game Extractor, reader for Recoil: [Viewer_ZBD_ZBDMDL.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ZBD_ZBDMDL.java)

## Samples

- [`GAME/ZBD/PLANES.ZBD`](https://archive.org/download/cri_ski_oem_ger/C_SKIES.iso/GAME%2FZBD%2FPLANES.ZBD) (6,083,868 bytes), from Crimson Skies
- [`3485_ZBD.rar`](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/3485_ZBD.rar) (92,999 bytes): a `.zbd` file from MechWarrior 3, from a [topic of the XeNTaX forum](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Humble%20Request%20For%20.zbd%20File%20Format%20Support_5101.md). Not checked which kind it is

## Original software

- [Recoil, demo](https://archive.org/details/RecoilDemo), Zipper Interactive, 1999, Windows, installer
- [Crimson Skies, demo](https://archive.org/details/CrimsonSkiesDemo), Zipper Interactive and Microsoft, 2000, Windows, installer
- [Crimson Skies](https://archive.org/details/cri_ski_oem_ger), 2000, Windows, German disc
- [MechWarrior 3](https://archive.org/details/MechWarrior_3_USA), Windows, American disc
- [MechWarrior 3: Pirate's Moon](https://archive.org/details/Nova_MechWarrior3PM_USA), Windows, American disc

## Related formats

- [MechWarrior 3 and Recoil ZBD textures](../m/mechwarrior-3-zbd-texture.md): the texture packages of the same games

## Technical specification

All numbers are 4 bytes long with the low byte first; coordinates are floating-point numbers. All positions count from the start of the file.

**Header of Recoil and MechWarrior 3** (36 bytes)

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | signature |
| 4 | 4 | version |
| 8 | 4 | number of textures |
| 12 | 4 | position of the textures |
| 16 | 4 | position of the materials |
| 20 | 4 | position of the meshes |
| 24 | 4 | places in the array of nodes |
| 28 | 4 | number of nodes used |
| 32 | 4 | position of the nodes |

In Pirate's Moon and Crimson Skies the header has 40 bytes: an extra number follows the version. Crimson Skies gives the index of a light where the others have the number of nodes.

**Meshes.** This part starts with three numbers: places in the array, meshes used, and an index that belongs to the last one. Then comes the array. Each place has a mesh record followed by the position of the mesh's data. A free place holds zeros and the index of the next free one. In Crimson Skies used and free places can be mixed; in the other games the used ones come first.

**Mesh record.** Its length is 84 bytes in Recoil, 92 in MechWarrior 3 and 100 in the later two. It holds flags, the number of nodes that use the mesh, the numbers of polygons, corner points, normals, morph points and lights, and for each kind a pointer. These pointers are memory addresses from the maker's own program: only whether one is zero matters. The later games add a number and a pointer for the materials.

**Data of a mesh**, without gaps:

1. corner points, normals and morph points, 3 numbers each;
2. lights, 76 bytes each, then the points that belong to the lights, 12 bytes each;
3. polygon records;
4. the lists that belong to the polygons, one polygon after another;
5. in the later two games: one record of 12 bytes per material (index of the material, number of polygons that use it, pointer).

**Polygon record**

| Field | Recoil, 28 bytes | MechWarrior 3, 36 bytes | Later games, 40 bytes |
|---|---|---|---|
| number of corners | low 8 bits of the first number | low 8 bits | low 9 bits |
| polygon has normals | bit `200` | bit `200` | bit `1000` |
| polygon is a triangle strip | not used | not used | bit `2000` |
| colours | none | pointer | pointer |
| materials | one index | one index | a count |

The bits are given in hexadecimal.

**Lists of a polygon.** First one index of a corner point for each corner, then one index of a normal for each corner if the polygon has normals. Recoil and MechWarrior 3 go on with two texture coordinates for each corner if the pointer for them is not zero. In the later games the indices of the materials come next, then a set of texture coordinates for each material. MechWarrior 3 and the later games end with three numbers of colour for each corner if there is a pointer for them. Indices start at 0.

## Open questions and notes

- Game Extractor reads the polygons of Recoil in the same way as mech3ax. It turns a polygon into triangles that all share its first corner.
- The layout of the nodes, materials and textures is in mech3ax, too, but not described here.
- The file `mechlib.zbd` of MechWarrior 3 and Pirate's Moon holds the models of the 'mechs. It is another format.
- The page follows a copy of mech3ax, because the original project has moved away from GitHub.

## Sources

- Date: <https://en.wikipedia.org/wiki/"Recoil_(video_game)">
- [README.md](https://github.com/AaronScottAndrews/mech3ax/blob/1a6242bf08ba6dd5e22d64b85c1b045094425d35/README.md)
- [common.rs](https://github.com/AaronScottAndrews/mech3ax/blob/1a6242bf08ba6dd5e22d64b85c1b045094425d35/crates/mech3ax-gamez/src/gamez/common.rs)
- [Recoil](https://github.com/AaronScottAndrews/mech3ax/blob/1a6242bf08ba6dd5e22d64b85c1b045094425d35/crates/mech3ax-gamez/src/gamez/rc/mod.rs)
- [MechWarrior 3](https://github.com/AaronScottAndrews/mech3ax/blob/1a6242bf08ba6dd5e22d64b85c1b045094425d35/crates/mech3ax-gamez/src/gamez/mw/mod.rs)
- [Pirate's Moon](https://github.com/AaronScottAndrews/mech3ax/blob/1a6242bf08ba6dd5e22d64b85c1b045094425d35/crates/mech3ax-gamez/src/gamez/pm/mod.rs)
- [Crimson Skies](https://github.com/AaronScottAndrews/mech3ax/blob/1a6242bf08ba6dd5e22d64b85c1b045094425d35/crates/mech3ax-gamez/src/gamez/cs/mod.rs)
- [common part](https://github.com/AaronScottAndrews/mech3ax/blob/1a6242bf08ba6dd5e22d64b85c1b045094425d35/crates/mech3ax-gamez/src/mesh/common.rs)
- [Recoil](https://github.com/AaronScottAndrews/mech3ax/blob/1a6242bf08ba6dd5e22d64b85c1b045094425d35/crates/mech3ax-gamez/src/mesh/rc.rs)
- [MechWarrior 3](https://github.com/AaronScottAndrews/mech3ax/blob/1a6242bf08ba6dd5e22d64b85c1b045094425d35/crates/mech3ax-gamez/src/mesh/mw.rs)
- [the two later games](https://github.com/AaronScottAndrews/mech3ax/blob/1a6242bf08ba6dd5e22d64b85c1b045094425d35/crates/mech3ax-gamez/src/mesh/ng.rs)
- [Viewer_ZBD_ZBDMDL.java](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ZBD_ZBDMDL.java)
