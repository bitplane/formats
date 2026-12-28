---
id: fantasy-earth-zero-mdl-oct
name: "Fantasy Earth Zero model (MDL, OCT)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["mdl", "oct"]
mime_types: []
platforms: ["Windows"]
developers: ["SoftGear"]
first_released: "<=2006"
date_basis: "sourced limit: the year of the game"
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

# Fantasy Earth Zero model (MDL, OCT)

Models of the online game Fantasy Earth Zero: figures and objects (`mdl`) and maps (`oct`). The textures are in a file with the same name and the ending `tex`.

## How to recognise it

The file begins with `HED0` (`mdl`) or `OCT0` (`oct`).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts models with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_FantasyEarthZero_mdl.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_FantasyEarthZero_mdl.py)

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "Fantasy Earth" and the web for the program of the game, which was an online game and has been shut down. The web archive's index has no saved program from its sites fezero.jp and fez.gamepotusa.com.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The file is a row of chunks. A chunk has a name of four letters, the length of its data (4 bytes), two numbers of which the first is mostly a count, and the data, filled up to a multiple of 16 bytes.

| Chunk | Content |
|---|---|
| `HED0`, `OCT0` | header; the count is the number of meshes; 48 bytes |
| `MTR0` | materials: 56 bytes, number of the texture (-1 for none), the rest not known |
| `OBJ0`, `WGP0`, `PRM0` | not known |
| `GRP0` | a group; its second number is the material of the next indices |
| `VTX0` | corner points. The size of one is the length of the chunk divided by the count, 52 or 56 bytes |
| `IDX0` | indices, 2 bytes each, three for a triangle |
| `FRM0` | frames: name of 32 bytes, 140 more bytes |

In a corner point the position comes first and the normal stands at byte 28; both have 3 floating-point numbers. The two texture coordinates are the last but one in a point of 52 bytes (byte 44) and the last in one of 56 bytes (byte 48).

**The file `tex`:** 4 bytes, a length, the number of textures, 0. Each texture has its length, a text of 4 letters for the kind (`tex` stands for DDS), 8 bytes, a name of 32 bytes, and the picture file.

## Open questions and notes

- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Fantasy_Earth_Zero>
- [`fmt_FantasyEarthZero_mdl.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_FantasyEarthZero_mdl.py)
