---
id: seven-souls-bsb-msh
name: "Seven Souls model (BSB, MSH)"
also_known_as: ["Seven Souls Online model"]
kinds: ["3D model or scene"]
extensions: ["bsb", "msh"]
mime_types: []
platforms: ["Windows"]
developers: ["CR Space"]
first_released: "<=2010"
date_basis: "sourced limit: the opening of the game in South Korea"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Seven Souls model (BSB, MSH)

Models of the online game Seven Souls Online. BSB files hold several meshes with materials, MSH files a single mesh without materials.

## How to recognise it

BSB begins with `BSOB`. MSH begins with `MESH`, followed by the number 1 or 2 in four bytes; a third kind begins with a number that is also in the name of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | two plug-ins show and convert the models, one for BSB and one for MSH |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-ins for Noesis: [`fmt_SevenSouls_bsb.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_SevenSouls_bsb.py), [`fmt_SevenSouls_msh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_SevenSouls_msh.py)
- [Press release of NHN of 13 April 2010](https://navercorp.com/media/pressReleasesDetail?seq=27924) on the first day of the game (in Korean)

## Samples

None recorded yet.

## Original software

Not found. Archive.org has nothing under the name in English or Korean, and the web archive has pages of the Korean site 7souls.hangame.com but no program.

## Related formats

None known.

## Technical specification

Low byte first. Numbers are 4 bytes. Names have their length in front, in 4 bytes. Indices count from 0, three for each triangle.

### BSB

| Size | Meaning |
|---|---|
| 4 | `BSOB` |
| 4 | not known |
| variable | name of the model |
| 20 | five numbers, not known |
| 1 | not known |
| 4 | number of materials |
| variable | materials |
| 4 | not known |
| 4 | number of meshes |
| 24 | six numbers, not known |
| variable | meshes |
| 4 | number of additional meshes |
| variable | additional meshes |

Material:

| Size | Meaning |
|---|---|
| 4 | number of the material |
| 36 | nine floating-point numbers |
| 4 | number of textures; if it is 0, one empty name follows |
| variable | for each texture its number and three names: texture, mask, normal map |

Mesh:

| Size | Meaning |
|---|---|
| 4 | not known |
| variable | name of the mesh |
| variable | an empty name |
| 1 | not known |
| variable | a name |
| 4 | not known |
| 4 | number of corner points |
| 4 | number of all triangles |
| 1 | whether there is a light map |
| variable | a name |
| 1 | not known |
| 12 | three numbers, not known |
| 192 | 48 floating-point numbers, perhaps three matrices |
| 1 | not known |
| 40 | ten floating-point numbers |
| 4 | number of corner points |
| 56 each | corner points: position at 0, normal at 12, texture coordinates at 24, floating-point numbers |
| 4 | number of groups of triangles |
| variable | for each group the number of triangles and the indices of 2 bytes |
| 4 | not known |
| 4 | number of the material |
| 4 | not known |

Additional mesh, perhaps for collisions:

| Size | Meaning |
|---|---|
| 4 | number of a material |
| variable | name |
| 4 | number of triangles |
| 4 | number of corner points |
| 192 | 48 floating-point numbers |
| 12 each | positions |
| 2 each | indices |

### MSH

Files with the mark `MESH`:

| Size | Meaning |
|---|---|
| 4 | `MESH` |
| 4 | 1 or 2 |
| 8 | not known |
| variable | name |
| 4 | number of corner points |
| 4 | number of triangles |
| variable | corner points |
| variable | only kind 2: a byte with a number, and as many bytes |
| variable | indices |

| Kind | Bytes for each corner point | Bytes for each index |
|---|---|---|
| 1 | 52 | 4 |
| 2 | 68 | 2 |
| without `MESH` | 32 | 4 |

In all three kinds the position is at 0, the normal at 12 and the texture coordinates at 24.

A file without the mark begins with the number from its file name and four unknown bytes. Then follow the name, the numbers of corner points and triangles, two numbers that the plug-in takes for counts of weights, the corner points and the indices.

## Open questions and notes

- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Date: <https://navercorp.com/media/pressReleasesDetail?seq=27924>
- [`fmt_SevenSouls_bsb.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_SevenSouls_bsb.py)
- [`fmt_SevenSouls_msh.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_SevenSouls_msh.py)
- [Press release of NHN of 13 April 2010](https://navercorp.com/media/pressReleasesDetail?seq=27924)
