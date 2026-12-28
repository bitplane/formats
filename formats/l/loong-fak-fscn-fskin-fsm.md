---
id: loong-fak-fscn-fskin-fsm
name: "Loong model (FAK, FSCN, FSKIN, FSM)"
also_known_as: ["Yi Jian Xiang FAK"]
kinds: ["3D model or scene"]
extensions: ["fak", "fscn", "fskin", "fsm"]
mime_types: []
platforms: ["Windows"]
developers: ["Dacheng Network"]
first_released: "<=2010"
date_basis: "sourced limit: the start of the game's open test in the West; the plug-ins do not say from which edition their files came"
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

# Loong model (FAK, FSCN, FSKIN, FSM)

A family of model files from the online game Loong (in the West: Loong: The Power of the Dragon, later Loong: Dragonblood). The four endings stand for four uses with nearly the same building blocks. The plug-ins name a second game with `.fak` files, Yi Jian Xiang; its files have the same head but simpler content.

## How to recognise it

Loong writes its texts in UTF-16, low byte first, so every letter of the mark is followed by a zero byte.

| Ending | First bytes |
|---|---|
| `.fak` of Loong | `AKK` and a zero in UTF-16: `41 00 4B 00 4B 00 00 00` |
| `.fak` of Yi Jian Xiang | `AKK` and a zero in single bytes: `41 4B 4B 00` |
| `.fscn` | `SCN` in UTF-16: `53 00 43 00 4E 00` |
| `.fsm` | `SMM` and a zero in UTF-16: `53 00 4D 00 4D 00 00 00` |
| `.fskin` | a text of five UTF-16 characters; the plug-in reads it but does not check it |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | five plug-ins show and convert the models: FAK of each game, FSCN, FSKIN and FSM. The one for FSKIN loads all such files of the folder together |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-ins for Noesis: [`fmt_loong_fak.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_loong_fak.py), [`fmt_YiJianXiang_fak.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_YiJianXiang_fak.py), [`fmt_loong_fscn.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_loong_fscn.py), [`fmt_loong_fskin.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_loong_fskin.py), [`fmt_loong_fsm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_loong_fsm.py)

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched. The [download page](https://web.archive.org/web/20120322003011/http://loong.gamigo.com:80/de/download/) of the European publisher Gamigo is in the web archive, but without the game.

## Related formats

None known.

## Technical specification

Low byte first. Numbers are 4 bytes unless something else is said; places count from the start of the file. "Half" is a floating-point number of 2 bytes.

### FAK of Loong

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | mark |
| 8 | 4 | not known |
| 12 | 4 | a kind, use not known |
| 16 | 4 | number of corner points |
| 20 | 4, 4 | number and place of the groups of triangles |
|  | 4, 4 | number and place of the materials |
|  | 4, 4 | number and place of the sets of corner points |
|  | 24 | six floating-point numbers, probably a box |
|  | 256 | not known |

The groups of triangles follow. Each one:

| Size | Meaning |
|---|---|
| 4 | number of the first corner point |
| 2 | number of the material, -1 for none |
| 2 | number of corner points of this group |
| 24 | six floating-point numbers |
| 4 | number of triangles |
| 2 each | three indices for each triangle; they count from the group's own first corner point |
| 20 | not known |

Then the corner points:

| Size | Meaning |
|---|---|
| 4 | mark or name of the set |
| 4 | floating-point number that tells the kind |
| 4 | number of bytes to skip |
| variable | those bytes |
| 4 | size |
| variable | the corner points of all groups, one group after the other |

| Kind | Bytes for each corner point | Position | Normal | Texture coordinates |
|---|---|---|---|---|
| 0.125 | 16 | 3 halves at 0 | 3 halves at 6 | 2 halves at 12 |
| 0.0333 or 0.0335 | 22 | 3 halves at 0 | 3 halves at 6 | 2 halves at 18 |

### Material of FAK, FSCN and FSKIN

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of the material |
| 4 | 68 | 17 floating-point numbers, probably colours |
| 72 | 4 | not known |
| 76 | 1536 | name of the texture, 768 characters in UTF-16 |
| 1612 | 1056 | name of a second picture, 528 characters; the plug-in for FSKIN uses it as normal map |

### FAK of Yi Jian Xiang

The head has the same fields in the same order, with a mark of 4 bytes and without the unknown number after it. In a group of triangles the first 8 bytes are read as four 2-byte numbers: unknown, material, unknown, number of corner points. The rest is equal.

The corner points come once for each pose:

| Size | Meaning |
|---|---|
| 4 | name of the pose, for example `walk` |
| 4 | floating-point number, not known |
| 4 | number of corner points |
| 32 each | position, normal (3 floating-point numbers each) and texture coordinates (2) |
| 4 | number of further entries |
| 36 each | not known |

Material:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of the material |
| 4 | 68 | 17 floating-point numbers |
| 72 | 3 | not known |
| 75 | 1057 | path of the texture, single bytes |

### FSCN

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | mark |
| 8 | 4, 4 | not known |
|  | 4, 4 | number and place of the corner points |
|  | 4, 4 | number and place of the groups of triangles |
|  | 4, 4 | number and place of the materials |
|  | 4, 4 | not known |
|  | 24 | six floating-point numbers |
|  | 256 | not known |
|  | 4 | not known |

A corner point has 40 bytes: position at 0, normal at 12, texture coordinates at 32, all floating-point numbers of 4 bytes. The 8 bytes at 24 are not explained; their size would fit a second pair of coordinates. The groups of triangles and the materials follow as in FAK.

### FSKIN

| Offset | Size | Meaning |
|---|---|---|
| 0 | 10 | mark, five characters |
| 10 | 2 | not known |
| 12 | 4 | a kind, use not known |
| 16 | 4, 4 | number and place of the corner points |
|  | 4, 4 | number and place of the parts |
|  | 4, 4 | number and place of the materials |
|  | 24 | six floating-point numbers |

Corner points have different lengths:

| Size | Meaning |
|---|---|
| 12 | position |
| 12 | normal |
| 32 | eight floating-point numbers, not known |
| 8 | texture coordinates |
| 4 | number of bones that move the point |
| 20 each | number of the bone and four floating-point numbers; which one is the weight is not said |

Each part:

| Size | Meaning |
|---|---|
| 32 | eight numbers, not known |
| 4 | number of triangles |
| 2 each | three indices for each triangle, into the list of the whole file |
| 4 | number of further index lists |
| variable | each with its number of triangles and three 2-byte indices for each; the plug-in skips them, perhaps they are coarser versions |
| 8 | not known |
| 4 | number of bones |
| 68 each | number of the bone and a 4 × 4 floating-point matrix |

### FSM

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | mark |
| 8 | 4 | number of meshes |
| 12 | 4 | kind of corner points |
| 16 | 4, 4 | number and place of the corner points |
|  | 4, 4 | number and place of the groups of triangles |
|  | 4, 4 | number and place of the materials |
|  | 4, 4 | not known, and a place |
|  | 24 | six floating-point numbers |
|  | 256 | not known |

Corner points of kind 1 have 32 bytes (position, normal, texture coordinates at 24), those of kind 0x17 have 44 bytes (texture coordinates at 36). The groups are built as in FAK. A material has its number, 17 floating-point numbers, two 2-byte numbers and 1296 characters in UTF-16. If the second of the two numbers is 242, these are three names of 768, 256 and 256 characters, 1280 in all; otherwise the plug-in takes them as one name.

The plug-ins for Loong turn the sign of X, which suggests a left-handed system of axes.

## Open questions and notes

- The plug-ins read the parts one after the other and mostly ignore the places in the head.
- For FSM the two kinds of material differ in length by 16 characters in the plug-in. Whether that is right was not checked with a file.
- Nothing was found about the game Yi Jian Xiang apart from the plug-in.
- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Date: <https://mmos.com/review/loong-dragonblood>
- [`fmt_loong_fak.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_loong_fak.py)
- [`fmt_YiJianXiang_fak.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_YiJianXiang_fak.py)
- [`fmt_loong_fscn.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_loong_fscn.py)
- [`fmt_loong_fskin.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_loong_fskin.py)
- [`fmt_loong_fsm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_loong_fsm.py)
