---
id: league-of-legends-skn
name: "SKN and SKL model (League of Legends)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["skn", "skl"]
mime_types: []
platforms: ["Windows", "Macintosh"]
developers: ["Riot Games"]
first_released: "<=2009"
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

# SKN and SKL model (League of Legends)

The figures of the game League of Legends (2009). The `.skn` has the mesh, the `.skl` with the same name the bones. This page describes the form of the first years.

## How to recognise it

The reader checks nothing. A `.skl` starts with 8 letters, which it doesn't name.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis with the [plugin by finale00](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_LeagueOfLegends_skn.py) | reads the mesh; the part for the bones is there but switched off |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Noesis plugin `fmt_LeagueOfLegends_skn.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_LeagueOfLegends_skn.py)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first and 4 bytes if nothing else is said.

**`.skn`:**

1. a number that marks the kind (not checked)
2. 2 bytes: is there a list of materials?
3. 2 bytes: number of meshes
4. if there is a list: the number of materials, and for each a name (64 bytes) and four numbers
5. number of indexes, number of points
6. the indexes, 2 bytes each, three for a triangle
7. the points, 52 bytes each:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | place |
| 12 | 20 | not used by the reader |
| 32 | 12 | normal |
| 44 | 8 | place on the texture |

**`.skl`:** 8 letters, two numbers, the number of bones, and for each bone 88 bytes: name (32), a number, a floating point number, and 12 floating point numbers.

The file doesn't name a texture. The reader looks for a `.dds` file with the name of the model in its own name.

## Open questions and notes

- The four numbers of a material aren't explained. They are needed to know which triangles get which material; the reader gives all the same.
- The game changed the format later. Newer versions weren't looked at.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/League_of_Legends>
- [Noesis plugin `fmt_LeagueOfLegends_skn.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_LeagueOfLegends_skn.py)
