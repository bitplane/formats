---
id: path-of-exile-model
name: "Path of Exile model (SM, SMD, AST)"
also_known_as: ["Path of Exile skinned mesh data", "DOLm"]
kinds: ["3D model or scene", "animation"]
extensions: ["sm", "smd", "ast"]
mime_types: []
platforms: ["Windows", "Xbox One", "PlayStation 4", "macOS"]
developers: ["Grinding Gear Games"]
first_released: "<=2013"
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

# Path of Exile model (SM, SMD, AST)

Figures of the online role-playing game Path of Exile come in three parts. The `.sm` file is a short text that names the mesh and its materials, the `.smd` file holds the mesh, and the `.ast` file holds the skeleton with its movements.

## How to recognise it

There are no identifying bytes. A `.sm` file is text of 16-bit characters that begins with the word `version`. A `.smd` file begins with a version byte; from version 3 on the letters `DOLm` stand at byte 32. The ending `.smd` is also used by [Valve studiomdl data (SMD, VTA)](../v/valve-studiomdl-data-smd.md) and [SMF (Simple Model Format of QSlim)](../s/simple-model-format-smf.md), which are something else.

## Versions and variants

| File | Versions seen by the readers | What changed |
|---|---|---|
| `.sm` | below 5, 5, 6 | 5 adds a box around the model, 6 adds groups of bones |
| `.smd` | 1, 2, 3 and later | 1 has corners of 64 bytes by the plug-in; 3 puts the mesh into a `DOLm` block with several levels of detail |
| `.ast` | below 8, 8 and later | 8 moves the movements into one packed block at the end; small fields are added in 7, 9, 10 and 11 |

## What opens it

| Program | What it does |
|---|---|
| poe_data_tools | reads all three files, and many other formats of the game (open source, Rust) |
| Noesis | shows and converts version 1 meshes with movements, with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- poe_data_tools, mesh: [`smd/parser.rs`](https://github.com/adamthedash/poe_data_tools/blob/8362e9a626aec843bafafe980b17e8736e4c738c/crates/poe_data_tools-lib/src/file_parsers/smd/parser.rs) and [`smd/types.rs`](https://github.com/adamthedash/poe_data_tools/blob/8362e9a626aec843bafafe980b17e8736e4c738c/crates/poe_data_tools-lib/src/file_parsers/smd/types.rs)
- poe_data_tools, the block with levels of detail: [`dolm/parser.rs`](https://github.com/adamthedash/poe_data_tools/blob/8362e9a626aec843bafafe980b17e8736e4c738c/crates/poe_data_tools-lib/src/file_parsers/dolm/parser.rs) and [`dolm/types.rs`](https://github.com/adamthedash/poe_data_tools/blob/8362e9a626aec843bafafe980b17e8736e4c738c/crates/poe_data_tools-lib/src/file_parsers/dolm/types.rs)
- poe_data_tools, skeleton and movements: [`ast/parser.rs`](https://github.com/adamthedash/poe_data_tools/blob/8362e9a626aec843bafafe980b17e8736e4c738c/crates/poe_data_tools-lib/src/file_parsers/ast/parser.rs) and [`ast/types.rs`](https://github.com/adamthedash/poe_data_tools/blob/8362e9a626aec843bafafe980b17e8736e4c738c/crates/poe_data_tools-lib/src/file_parsers/ast/types.rs)
- poe_data_tools, the text file: [`sm/parser.rs`](https://github.com/adamthedash/poe_data_tools/blob/8362e9a626aec843bafafe980b17e8736e4c738c/crates/poe_data_tools-lib/src/file_parsers/sm/parser.rs)
- Plug-in for Noesis: [`fmt_PoE_sm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/demonsangel/fmt_PoE_sm.py)

## Samples

None recorded yet.

## Original software

- [Path of Exile, closed beta](https://archive.org/details/path-of-exile-pax-2011-closed-beta) (Grinding Gear Games, August 2011, Windows): disc image, with the archive `Content.ggpk`
- [Path of Exile 0.10.1b](https://archive.org/details/path-of-exile-0.10.1b) (2013, Windows): open beta
- [Path of Exile](https://www.pathofexile.com/): the maker's own site; the game is free

## Related formats

None known.

## Technical specification

Low byte first.

**`.sm`.** Lines of text: `version` and a number; `SkinnedMeshData` and the name of the `.smd` file in quotation marks; `Materials` and a number, then that many lines with the name of a material in quotation marks and a number; from version 5 `BoundingBox` with its numbers; from version 6 `BoneGroups` and a number, then lines with a name, a count and the names of bones.

**`.smd`, versions 1 and 2.** Head:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | version |
| 1 | 4 | number of triangles |
| 5 | 4 | number of corners |
| 9 | 1 | bits that say what a corner holds |
| 10 | 2 | number of parts |
| 12 | 4 | length of all names in bytes |
| 16 | 24 | box around the model, 6 floats |

Version 2 has 4 more bytes here. Then follow for every part two numbers of 4 bytes (length of its name in bytes, first triangle), the names in 16-bit characters, the triangles and the corners. A triangle is three corner numbers of 2 bytes, or of 4 bytes if there are 65536 corners or more.

The readers disagree about the corners. By poe_data_tools:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | position, 3 floats |
| 12 | 4 | normal, 4 bytes with sign |
| 16 | 4 | tangent, 4 bytes with sign |
| 20 | 4 | texture coordinates, 2 floats of 16 bits |
| 24 | 4 | bone numbers |
| 28 | 4 | weights, 4 bytes |

If bit 1 of the corner's bits is set, 4 more bytes follow; if bit 0 is set, a second pair of texture coordinates. The plug-in, made for version 1, reads 64 bytes per corner instead: position at 0 and normal at 12 (3 floats each), texture coordinates at 40 (2 floats), 4 bone numbers of 1 byte at 48 and 3 weights (floats) at 52; the fourth weight is what is missing to 1.

**`.smd` from version 3.** After the version byte: 1 byte with the bits of the corners, 2 bytes number of parts, 4 bytes length of all names, 24 bytes box, then the block `DOLm`:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `DOLm` |
| 4 | 2 | kind or version, not known |
| 6 | 1 | number of levels of detail |
| 7 | 2 | number of parts |
| 9 | 4 | bits that say what a corner holds |

For each level the number of triangles and the number of corners follow (4 bytes each). Then for each level: for every part the first index and the number of indices (4 bytes each), the triangles, the corners. A corner is the position (3 floats), then by the bits:

| Bit | Value | Adds |
|---|---|---|
| | always | normal and tangent, 4 bytes with sign each |
| 3 | 8 | texture coordinates, 2 floats of 16 bits |
| 2 | 4 | 4 bone numbers and 4 weights, 1 byte each |
| 1 | 2 | 4 bytes, not known |
| 0 | 1 | second texture coordinates |
| 6 | 64 | 4 bytes, not known |

After the block come the lengths of the names of the parts (4 bytes each) and the names. The file ends with shapes for collisions: ellipsoids, spheres, pairs of spheres, and corners bound to bones. Their order depends on a further version number (2, 3 or 4).

**`.ast`.** Head, 8 bytes: version, number of bones, 1 byte not known, number of movements (2 bytes), 2 bytes not known, number of lights.

A bone: number of the next bone with the same parent and number of its first child (1 byte each, 255 for none), a matrix of 16 floats, length of the name, from version 8 one more byte, the name.

A movement: number of tracks, 1 byte not known, frames per second, 1 byte not known, (from version 10: 1 byte), length of the name, (from 11: length of the parent movement's name), (from 8: place and length of its data in the packed block, 4 bytes each), the names. Below version 8 the tracks follow at once.

A track of poe_data_tools: 1 byte, the number of the bone (4 bytes), six counts (4 bytes each; from version 10 one more number), then the keys: scales (time and 3 floats), rotations (time and 4 floats), positions (time and 3 floats), and three more lists of the same three forms.

## Open questions and notes

- The plug-in reads tracks with times of 2 bytes and other counts; that is an older state of the `.ast` file. Which version of the game changed it isn't known.
- The packing of the block at the end of `.ast` files from version 8 on was not described here.
- The names of the bits were taken from the way poe_data_tools reads them; the unknown fields are unknown there too.

## Sources

- Date: <https://en.wikipedia.org/wiki/Path_of_Exile>
- [`smd/parser.rs`](https://github.com/adamthedash/poe_data_tools/blob/8362e9a626aec843bafafe980b17e8736e4c738c/crates/poe_data_tools-lib/src/file_parsers/smd/parser.rs)
- [`smd/types.rs`](https://github.com/adamthedash/poe_data_tools/blob/8362e9a626aec843bafafe980b17e8736e4c738c/crates/poe_data_tools-lib/src/file_parsers/smd/types.rs)
- [`dolm/parser.rs`](https://github.com/adamthedash/poe_data_tools/blob/8362e9a626aec843bafafe980b17e8736e4c738c/crates/poe_data_tools-lib/src/file_parsers/dolm/parser.rs)
- [`dolm/types.rs`](https://github.com/adamthedash/poe_data_tools/blob/8362e9a626aec843bafafe980b17e8736e4c738c/crates/poe_data_tools-lib/src/file_parsers/dolm/types.rs)
- [`ast/parser.rs`](https://github.com/adamthedash/poe_data_tools/blob/8362e9a626aec843bafafe980b17e8736e4c738c/crates/poe_data_tools-lib/src/file_parsers/ast/parser.rs)
- [`ast/types.rs`](https://github.com/adamthedash/poe_data_tools/blob/8362e9a626aec843bafafe980b17e8736e4c738c/crates/poe_data_tools-lib/src/file_parsers/ast/types.rs)
- [`sm/parser.rs`](https://github.com/adamthedash/poe_data_tools/blob/8362e9a626aec843bafafe980b17e8736e4c738c/crates/poe_data_tools-lib/src/file_parsers/sm/parser.rs)
- [`fmt_PoE_sm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/demonsangel/fmt_PoE_sm.py)
