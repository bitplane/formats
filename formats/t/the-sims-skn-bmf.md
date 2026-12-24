---
id: the-sims-skn-bmf
name: "The Sims body mesh (SKN, BMF)"
also_known_as: ["The Sims skin", "Vitaboy mesh", "Deformable mesh", "MESH (The Sims Online)"]
kinds: ["3D model or scene"]
extensions: ["skn", "bmf", "mesh"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Maxis"]
first_released: "<=2000"
date_basis: "sourced limit: release of The Sims"
registry_ids:
  just_solve: "SKN/BMF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# The Sims body mesh (SKN, BMF)

The first game of The Sims (2000) stores the bodies and heads of its people, and the things they hold or wear, in these files. A file has the skin of the shape and says which bones move which vertices. SKN is text; BMF holds the same fields in binary. The bones and the movements are in other files.

## How to recognise it

- There is no signature. A BMF file begins with a length byte and the name of the skin, which is also the file name without its ending; then a length byte and the name of a texture.
- An SKN file has the same two names on its first two lines, then a line with the count of bones.

## Versions and variants

| Ending | Form |
|---|---|
| `.skn` | text, lines ended by CR LF |
| `.bmf` | binary, little-endian |
| `.mesh` | The Sims Online: big-endian, with a 32-bit version number, 2, in place of the two names |

## What opens it

| Program | What it does |
|---|---|
| FreeSO | free new version of the client of The Sims Online; its code reads all three forms |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Greg Noel worked the format out from the game's files: [SKN/BMF File Format](http://web.archive.org/web/2010id_/http://simtech.sourceforge.net/tech/bmf.html) (archive copy, the site is gone)
- Reader and writer in FreeSO: [Mesh.cs](https://github.com/riperiperi/FreeSO/blob/2cf94cc76082d5fac47082ed22a06284601e1a67/TSOClient/tso.vitaboy.model/Mesh.cs) with [BCFReadProxy.cs](https://github.com/riperiperi/FreeSO/blob/2cf94cc76082d5fac47082ed22a06284601e1a67/TSOClient/tso.files/Utils/BCFReadProxy.cs) for text
- Just Solve: [SKN/BMF](http://fileformats.archiveteam.org/wiki/SKN/BMF)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [The Sims sprite](../t/the-sims-sprite.md)

## Technical specification

All counts and indices are 32-bit, all other numbers 32-bit floats. A text in BMF has one byte with its length before it. In SKN each entry has a line of its own.

1. Name of the skin, name of the usual texture. The game often takes a different texture.
2. Count of bones, and the names of the bones.
3. Count of triangles, and for each three vertex numbers from 0, counter-clockwise seen from outside.
4. Count of bindings, and for each five numbers: bone, first plain vertex, count of plain vertices, first blended vertex (−1 if there is none), count of blended vertices.
5. Count of texture points, and for each two floats from 0 to 1. There is one for each plain vertex.
6. Count of blendings, and for each two whole numbers: weight and plain vertex. In SKN the vertex stands first.
7. Count of all vertices, and for each six floats: position and normal. First come the plain vertices, then the blended ones.

A position is measured from the bone that the vertex is bound to. A blended vertex is a second position for a plain vertex, seen from another bone. The place on the screen is a mix of both; FreeSO divides the weight by 32768 to get the part of the blended vertex.

## Open questions and notes

- For the last list the two sources differ. Noel gives x, y, z in BMF but z, y, x in SKN. FreeSO reads both in the same order, and changes the sign of x.
- How the game itself uses the weight was not known to Noel; the factor is from FreeSO.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Sims_%28video_game%29>
- [SKN/BMF File Format](http://web.archive.org/web/2010id_/http://simtech.sourceforge.net/tech/bmf.html)
- [Mesh.cs](https://github.com/riperiperi/FreeSO/blob/2cf94cc76082d5fac47082ed22a06284601e1a67/TSOClient/tso.vitaboy.model/Mesh.cs)
- [BCFReadProxy.cs](https://github.com/riperiperi/FreeSO/blob/2cf94cc76082d5fac47082ed22a06284601e1a67/TSOClient/tso.files/Utils/BCFReadProxy.cs)
- [SKN/BMF](http://fileformats.archiveteam.org/wiki/SKN/BMF)
