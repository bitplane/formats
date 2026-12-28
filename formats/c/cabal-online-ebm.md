---
id: cabal-online-ebm
name: "Cabal Online model (EBM, ECH)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["ebm", "ech"]
mime_types: []
platforms: ["Windows"]
developers: ["ESTsoft"]
first_released: "<=2005"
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

# Cabal Online model (EBM, ECH)

Characters and objects of the online game Cabal. A file holds its textures, meshes, bones and movements.

## How to recognise it

The first two bytes are 3 and a number from `ED` to `F0` in hexadecimal; then come `03 00`.

## Versions and variants

Four marks are known: `03 ED 03 00`, `03 EE 03 00`, `03 EF 03 00` and `03 F0 03 00`. The blocks are the same in all. In files with `03 EF` and `03 F0` the movements work in another way that the 3ds Max scripts do not support.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts the model with a plug-in |
| CABAL Online 3ds Scripts | scripts that open and write the files in 3ds Max 2010 or later; no longer worked on |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_CabalOnline_ebm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_CabalOnline_ebm.py)
- Scripts for 3ds Max by Kanaho: [`import_ebm_cabal.ms`](https://github.com/Michael-K-GH/CABAL-Online-3ds-Scripts/blob/51cbd3dd919e75106ad11c9c9a405620a1d75454/import_ebm_cabal.ms), [README](https://github.com/Michael-K-GH/CABAL-Online-3ds-Scripts/blob/51cbd3dd919e75106ad11c9c9a405620a1d75454/README.md)

## Samples

None recorded yet.

## Original software

- [Cabal Online](https://archive.org/details/install-disc_202608), a disc with the installer `CabalSetup_SG.exe` of January 2008, for Windows
- [Cabal Online, installer for Europe](https://archive.org/details/11132014-eu-setup), November 2014

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Texts have their length in front, 2 bytes.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark |
| 4 | 2 | not known |
| 6 | 1 | flags |
| 7 | 1 | limit for the test of transparency |
| 8 | 2 | not known |
| 10 | 24 | box, lowest and highest corner |
| 34 | 4 | scale in percent |

Blocks follow to the end of the file. Each begins with its kind (4 bytes) and the number of its entries (2 bytes).

| Kind | Bytes in the file | Contents |
|---|---|---|
| 0x41470201 | `01 02 47 41` | materials |
| 0x41470202 | `02 02 47 41` | meshes |
| 0x41470203 | `03 02 47 41` | bones |
| 0x41470204 | `04 02 47 41` | movements |

**Material:** colours for ambient, diffuse, specular and emissive light (the Noesis plug-in takes diffuse first), 4 floating-point numbers each; a power; then the texture: name, length (4 bytes), a whole DDS file, 26 more bytes.

**Mesh:** name; two matrices of 16 floating-point numbers, world and local; a number; the material (1 byte); number of corner points and number of triangles (2 bytes each); the corner points, 32 bytes each: position, normal (3 floating-point numbers each), texture coordinates (2); the indices, 2 bytes each. A block `05 02 47 41` can follow with the weights: a number of entries (2 bytes), and in each entry for every bone a count, as many numbers of corner points and as many weights.

**Bone:** name, number of its parent (4 bytes, -1 for none), its own matrix and that of the parent. Its own matrix is stored inverted: the 3ds Max script turns it round to place the bone.

**Movement:** name, number of bones (2 bytes). For each bone its name, then the number of shifts with a time in seconds and 3 floating-point numbers each, and the number of rotations with a time and a quaternion of 4 floating-point numbers each (x, y, z, w). Both are relative to the parent; the script also inverts the quaternion.

## Open questions and notes

- In a mesh the 3ds Max script turns the second texture coordinate round (1 minus the value).
- What the 26 bytes after a texture hold is not known; the script calls them layer information.

## Sources

- Date: <https://en.wikipedia.org/wiki/Cabal_Online>
- [`fmt_CabalOnline_ebm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_CabalOnline_ebm.py)
- [`import_ebm_cabal.ms`](https://github.com/Michael-K-GH/CABAL-Online-3ds-Scripts/blob/51cbd3dd919e75106ad11c9c9a405620a1d75454/import_ebm_cabal.ms)
- [README](https://github.com/Michael-K-GH/CABAL-Online-3ds-Scripts/blob/51cbd3dd919e75106ad11c9c9a405620a1d75454/README.md)
