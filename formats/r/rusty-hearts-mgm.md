---
id: rusty-hearts-mgm
name: "Rusty Hearts model (MGM)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["mgm"]
mime_types: []
platforms: ["Windows"]
developers: ["Stairway Games"]
first_released: "<=2011"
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

# Rusty Hearts model (MGM)

Models of the online game Rusty Hearts. A file is a directory of sections for materials, fixed meshes and meshes with bones.

## How to recognise it

No identifying bytes are known. The plug-in skips the first five bytes without a check.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts models with a plug-in; it loads all `.mgm` files of the folder together |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_RustyHearts_mgm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_RustyHearts_mgm.py)

## Samples

None recorded yet.

## Original software

- [Rusty Hearts](https://archive.org/details/rusty-hearts) (Stairway Games, 2011, Windows): the files of the Steam version
- [Rusty Hearts, another copy](https://archive.org/details/RustyHearts_579)

## Related formats

None known.

## Technical specification

Low byte first. Numbers are 4 bytes. Texts are UTF-16; lengths count characters.

| Size | Meaning |
|---|---|
| 5 | not known, probably a mark |
| 4 | not known |
| 4 | number of sections |
| 4 each | places of the sections, from the start of the file |
| 4 each | sizes of the sections |
| 4 each | kinds of the sections |

| Kind | Section |
|---|---|
| 1 | materials |
| 5 | fixed meshes |
| 6 | one mesh with bones |

Other kinds are skipped by the plug-in.

Section 1 begins with an unknown number and the number of materials. Each material:

| Size | Meaning |
|---|---|
| 4 | not known |
| 4, 4 | lengths of two names |
| variable | a name, then the name of the material |
| 5 | not known |
| 4 | number of properties |
| 8 | not known |
| 52 each | properties |
| variable | text in single bytes, closed by a zero byte |
| 21 | not known |
| 4 | `.\` in UTF-16 at the start of the path |
| variable | rest of the path of the texture, closed by a zero character |

Section 5:

| Size | Meaning |
|---|---|
| 4 | length of a name |
| 12 | not known |
| variable | the name |
| 4 | number of meshes |

and for each mesh:

| Size | Meaning |
|---|---|
| 4 | length of the name |
| variable | the name |
| 4 | number of corner points |
| 4 | number of triangles |
| 4 | number of the material, counted from 0 |
| 51 | not known |
| 32 each | corner points |
| 2 each | three indices for each triangle, counted from 0 |

Section 6:

| Size | Meaning |
|---|---|
| 4, 4 | lengths of two names |
| 8 | not known |
| variable | the two names |
| 4 | number of the material, counted from 1 |
| 4 | length of the name of the material |
| variable | that name |
| 4 | number of corner points |
| 4 | number of triangles |
| 15 | not known |
| 4 | kind of mesh |
| 32 each | corner points |
| 2 each | three indices for each triangle, counted from 0 |

A corner point has 32 bytes in both sections: position, normal and texture coordinates as floating-point numbers. The weights for the bones are not in this part and were not found.

## Open questions and notes

- The plug-in counts the materials from 0 in section 5 and from 1 in section 6.
- That the four bytes before the path are `.\` is taken from a remark in the plug-in ("skip current directory").
- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Rusty_Hearts>
- [`fmt_RustyHearts_mgm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_RustyHearts_mgm.py)
