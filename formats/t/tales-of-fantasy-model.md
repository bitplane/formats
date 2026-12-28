---
id: tales-of-fantasy-model
name: "Tales of Fantasy model (SKEM, SM)"
also_known_as: ["Tales of Fantasy SKEM", "Tales of Fantasy SM"]
kinds: ["3D model or scene"]
extensions: ["skem", "sm", "anim"]
mime_types: []
platforms: ["Windows"]
developers: ["IGG"]
first_released: "<=2010"
date_basis: "sourced limit: the first closed test of the game"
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

# Tales of Fantasy model (SKEM, SM)

Models of the online role-playing game Tales of Fantasy. A `.skem` holds the parts of a figure that moves with bones; a `.sm` holds one rigid mesh. The movements are in `.anim` files.

## How to recognise it

Neither file has a mark of its own. A `.sm` starts with a count that is followed by three times as many floating-point numbers.

## Versions and variants

| Ending | Content |
|---|---|
| `.sm` | rigid mesh |
| `.skem` | body parts with weights for bones |
| `.anim` | movements |

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows both kinds of model with two plug-ins; of a `.skem` it reads the first kind of body part only |
| 3D Object Converter | from version 6.0 it opens `.sm`, `.skem` and the textures `.qtx`, according to its author in the forum topic |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-ins for Noesis: [`fmt_talesOfFantasy_SM.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_talesOfFantasy_SM.py) and [`fmt_talesOfFantasy_SKEM.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_talesOfFantasy_SKEM.py)
- Forum topic of the years 2011 to 2014 with a second, independent description of `.skem` and `.anim`: [Tales of Fantasy](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Tales%20of%20Fantasy_6934.md)

## Samples

None recorded yet.

## Original software

- [Tales of Fantasy 0.2.170](https://web.archive.org/web/2011/http://download.igg.com/tof/20110428/tof_setup_0.2.170.exe), IGG, April 2011, Windows: the installer of the game, from the maker's server (archived copy). The [game's site](https://web.archive.org/web/20111225031535/http://tof.igg.com:80/) led to it. Whether the whole file was saved was not checked

## Related formats

None known.

## Technical specification

Numbers have the low byte first. Counts have 4 bytes, coordinates are floating-point numbers of 4 bytes.

### SM

Five lists follow each other. Before each stands the number of its entries.

| List | Size of an entry |
|---|---|
| positions | 12 |
| normals | 12 |
| texture coordinates | 8 |
| three numbers, not known | 12 |
| corner numbers of the triangles | 2 |

### SKEM

The file starts with the number of kinds of body part, such as hands, head or hair. Each kind has a number that is not known, the number of its parts, and the parts. A part has:

| Size | Meaning |
|---|---|
| 2 + n | length of the name, name |
| 4 | not known |
| 4 + n × 12 | positions |
| 4 + n × 12 | normals |
| 4 + n × 8 | texture coordinates |
| 4 + n × 12 | three numbers, not known |
| 4 + n × 16 | four weights for each corner |
| 4 + n × 16 | four bone numbers for each corner; whole numbers, but stored as floating-point numbers |
| 4 + n × 2 | corner numbers of the triangles; three make a triangle |
| 17 | four numbers and one byte, not known |
| 4 + n × 2 | not known |
| 4 + n × 12 | not known |

### ANIM

The number of movements comes first. Each movement has the number of bones and the number of frames, then for each bone and each frame a quaternion (16 bytes) and a position (12 bytes).

## Open questions and notes

- The list of 3D Object Converter names these files after another game, "QQXY". Its author gives version 6.0 (November 2014) as the first that opens them, in the topic [QQXY (*.qtx)](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/QQXY%20%28.qtx%29_12053.md).
- The plug-in turns x round and exchanges y and z before it shows a model.
- The textures `.qtx` have no header. They hold compressed pixels, but not the width and height.
- The order of the four numbers of a quaternion isn't given in the forum topic.

## Sources

- Date: <https://www.engadget.com/2010/04/07/tales-of-fantasy-announces-closed-beta/>
- [`fmt_talesOfFantasy_SM.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_talesOfFantasy_SM.py)
- [`fmt_talesOfFantasy_SKEM.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_talesOfFantasy_SKEM.py)
- [Tales of Fantasy](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Tales%20of%20Fantasy_6934.md)
