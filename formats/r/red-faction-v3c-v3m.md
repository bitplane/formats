---
id: red-faction-v3c-v3m
name: "V3C and V3M model (Red Faction)"
also_known_as: ["V3D", "RFCM", "RF3D"]
kinds: ["3D model or scene"]
extensions: ["v3c", "v3m"]
mime_types: []
platforms: ["Windows"]
developers: ["Volition"]
first_released: "<=2001"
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

# V3C and V3M model (Red Faction)

The meshes of the shooter Red Faction (2001) by Volition: `.v3m` for things that don't bend and `.v3c` for characters with bones. A file has one or more objects, each in up to three levels of detail.

## How to recognise it

- `.v3m`: the bytes `D3FR`
- `.v3c`: the bytes `MCFR`

Then follows the version 0x40000. The letters are `RF3D` and `RFCM` as numbers with the low byte first.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the mesh, without textures |
| [rf-reversed](https://github.com/rafalh/rf-reversed) | not a program but a description of the game's formats as C headers and Kaitai files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [rf-reversed, `v3m_v3c_format.h`](https://github.com/rafalh/rf-reversed/blob/d8ad805fe57e70f0ff3885316ff782a99f490831/v3m_v3c_format.h): the whole format with remarks
- [Game Extractor, `Viewer_VPP_V3C_MCFR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VPP_V3C_MCFR.java): a second reader that agrees

## Samples

None recorded yet.

## Original software

- [Red Faction Demo](https://archive.org/details/RedFactionInternationalDemo) (Windows, 2001)
- [Red Faction](https://store.steampowered.com/app/20530/) at Steam (2001)

## Related formats

None known.

## Technical specification

Numbers have the low byte first, and 4 bytes if nothing else is said. Points and other coordinates are floating point.

**Header**, 40 bytes:

| Offset | Meaning |
|---|---|
| 0 | letters, see above |
| 4 | version, 0x40000 |
| 8 | number of objects |
| 12 | number of all points, 0 in the game's files |
| 16 | number of all triangles, 0 in the game's files |
| 20 | unknown |
| 24 | number of materials in all objects |
| 28, 32 | unknown, 0 |
| 36 | number of spheres for collisions |

Then come sections with four letters (backwards) and a size (4 bytes):

| Bytes | Section |
|---|---|
| `MBUS` | an object. The size is 0 in the game's files, so it has to be read through to find its end |
| `HPSC` | a sphere for collisions: name (24 bytes), number of its bone or −1, centre (12), radius |
| `ENOB` | bones: how many (50 at most), then for each a name (24 bytes), rotation as a quaternion (16), place (12) and the number of the parent, −1 for the root |
| `BMUD` | left out of the game's files |
| four zero bytes | the end |

**Object:** name (24 bytes), a second name (24), version 7, number of levels n (1 to 3), n distances from which each level is used, shift (12), radius, box around it (24). Then the levels, most detail first. Then the number of materials and the materials (84 bytes each), a number m (always 1), and m records with a name (24) and a floating point number (0).

**Material:** texture name (32 bytes), how much it glows, 0 to 1, two unknown numbers (0), how much it reflects, name of the reflected texture (32), flags.

**Level of detail:**

1. flags: 1 has a table for shape changes, 2 a character, 4 reflects, 0x10 use the finest level for collisions, 0x20 has planes for its triangles
2. number of points, number of batches b (2 bytes), size of the mesh data, the mesh data, a number that is −1 or 0
3. b records of 18 bytes: number of points, number of triangles, and the sizes in bytes of the places, the indexes, the same-place list, the bones and the texture places (2 bytes each), then flags for drawing (4)
4. number of named spots, number of textures (7 at most). For each texture the number of its material (1 byte) and its name, ended by 0

**Mesh data:** it starts with 56 bytes for each batch, of which only the number at 0x20 counts: the texture. Then come the batches. After each of the following lists there are bytes to fill up to a multiple of 16, counted from the start of the mesh data; they come after the 56-byte records too.

| List | For each |
|---|---|
| places | point: 12 bytes |
| normals | point: 12 bytes |
| texture places | point: 8 bytes |
| triangles | triangle: three point numbers and flags, 2 bytes each. Flag 0x20 means seen from both sides |
| planes, only with flag 0x20 of the level | triangle: normal (12) and distance (4) |
| same-place list | point: 2 bytes. If the number d is above 0, this point is in the same place as the one d before it |
| bones, only if their size isn't 0 | point: four weights from 0 to 255 and four bone numbers, 0xFF for none |
| table for shape changes, only with flag 1 of the level | point of the whole level: 2 bytes |

After the batches follow the named spots, 100 bytes each: name (68), rotation as a quaternion (16), place (12) and a number, −1. The description says that they are the special points the game looks up by name, such as `thruster_11`.

## Open questions and notes

- Game Extractor calls the last number of a named spot the number of its bone.

## Sources

- Date: <https://en.wikipedia.org/wiki/Red_Faction_(video_game)>
- [rf-reversed, `v3m_v3c_format.h`](https://github.com/rafalh/rf-reversed/blob/d8ad805fe57e70f0ff3885316ff782a99f490831/v3m_v3c_format.h)
- [Game Extractor, `Viewer_VPP_V3C_MCFR.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VPP_V3C_MCFR.java)
