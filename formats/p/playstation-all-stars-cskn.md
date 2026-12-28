---
id: playstation-all-stars-cskn
name: "PlayStation All-Stars Battle Royale model (CSKN)"
also_known_as: ["MODL (PlayStation All-Stars)"]
kinds: ["3D model or scene"]
extensions: ["cskn", "cmdl"]
mime_types: []
platforms: ["PlayStation 3"]
developers: ["SuperBot Entertainment"]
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

# PlayStation All-Stars Battle Royale model (CSKN)

Models of the fighting game PlayStation All-Stars Battle Royale for the PlayStation 3. The numbers of the corners are packed with a method for the processors of that console.

## How to recognise it

The file starts with `MODL`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows the shape without texture, with one of two plug-ins |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Two plug-ins for Noesis: [`psa.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/chrrox/import/beta/psa.py), which unpacks the corner numbers itself, and [`fmt_chrrox_psa.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/chrrox/import/beta/fmt_chrrox_psa.py)
- Forum topic from 2019: [converting a cskn/cmdl file to a readable 3d format](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/converting%20a%20cskncmdl%20file%20to%20a%20readable%203d%20format._20723.md)

## Samples

None recorded yet.

## Original software

- [PlayStation All-Stars Battle Royale, American disc](https://archive.org/details/play-station-all-stars-battle-royale-bcus-98472) (2012, PlayStation 3)
- [PlayStation All-Stars Battle Royale, European version](https://archive.org/details/play-station-all-stars-battle-royale-europe-ps3) (SuperBot Entertainment and Sony, 20 November 2012, PlayStation 3)

## Related formats

None known.

## Technical specification

Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `MODL` |
| 4 | 4 | version |
| 8 | 4 | number of meshes |
| 12 | 4 | place of the table of meshes |

The table has 128 bytes for each mesh:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | not known |
| 8 | 2 | number of corners |
| 10 | 2 | number of corner numbers |
| 12 | 4 | not known |
| 16 | 4 | place of the corner numbers |
| 20 | 2 | their packed size |
| 22 | 2 | not known |
| 24 | 4 | place of the corners |
| 28 | 4 | another place, not known |
| 32 | 2 | a size; both plug-ins read it and don't use it |
| 34 | 94 | not known |

A corner has 16 bytes: the position as three floating-point numbers, and 4 bytes that are not known.

### Corner numbers

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | how many numbers are stored, c |
| 2 | 2 | base, b |
| 4 | 2 | size of the first bit field in bytes, s |
| 6 | 1 | bits for each stored number, w |
| 7 | 1 | not known |

Three bit fields follow. Each begins at a new byte, and the highest bit comes first.

| Field | Size | Meaning |
|---|---|---|
| order | s bytes | 1 bit for each corner that is needed |
| triangles | 2 bits for each triangle | how the triangle is made from the one before |
| stored numbers | c × w bits | the differences |

1. From each stored number, b is taken away. From the ninth on, the result of the number eight places before is added.
2. For each bit of the first field: 0 gives the next number of a counter that starts at 0, 1 gives the next result of step 1.
3. The triangles take their corners from the list of step 2:

| Bits | New triangle |
|---|---|
| 0 | second corner = old third corner; third = next from the list |
| 1 | first corner = old third corner; third = next from the list |
| 2 | first and second change places; third = next from the list |
| 3 | all three are the next from the list |

## Open questions and notes

- The plug-ins turn round the order of the corners of a triangle.
- Where normals, texture coordinates and weights are stored isn't shown by either plug-in.

## Sources

- Date: <https://en.wikipedia.org/wiki/PlayStation_All-Stars_Battle_Royale>
- [`psa.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/chrrox/import/beta/psa.py)
- [`fmt_chrrox_psa.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/chrrox/import/beta/fmt_chrrox_psa.py)
- [converting a cskn/cmdl file to a readable 3d format](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/converting%20a%20cskncmdl%20file%20to%20a%20readable%203d%20format._20723.md)
