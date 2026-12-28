---
id: dino-and-aliens-msh
name: "Dino and Aliens model (MSH)"
also_known_as: ["Nevosoft MSH"]
kinds: ["3D model or scene"]
extensions: ["msh"]
mime_types: []
platforms: ["Windows"]
developers: ["Nevosoft"]
first_released: "<=2004"
date_basis: "sourced limit: the game came out in 2004, [RAWG](https://rawg.io/games/dino-and-aliens)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Dino and Aliens model (MSH)

Dino and Aliens is an arcade game by Nevosoft. Its `.msh` files each hold one mesh: points, triangles and texture coordinates. They lie in the game's `.dat` archives. Many other programs use the ending `.msh` for formats that have nothing to do with this one.

## How to recognise it

- The first three bytes are `MSH`.
- With V points and T triangles the file is 37 + 12 × V + 36 × T bytes long. V and T stand at offsets 29 and 33.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Blender 2.49 import script by Boguslaw Radomski and shakotay2 | reads points, triangles and texture coordinates; printed in the forum topic |
| 3D Object Converter | closed program; its author took part in the topic |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Forum topic [dino and aliens msh files](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/dino%20and%20aliens%20msh%20files_9385.md), 2012: two versions of the script, and the list of parts of one file.
- Forum topic [Dino and Aliens](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Dino%20and%20Aliens_9178.md), 2012: a QuickBMS script for the archives.

## Samples

None recorded yet.

## Original software

- [Dino and Aliens, demo](https://archive.org/details/dino_demo), Nevosoft, 2004, for Windows

## Related formats

None known.

## Technical specification

All numbers are little-endian. Whole numbers and floats have four bytes.

%
3 | `MSH`
26 | not known
4 | number of points, V
4 | number of triangles, T
12 × V | points: x, y, z as floats
12 × T | triangles: three point numbers, counted from 0
24 × T | texture coordinates: for every triangle three pairs u, v of floats, one pair for each corner in the same order
%

The texture coordinates belong to the corners of the triangles, not to the points, so a point can have different ones in different triangles. The mesh has no normals and no name of a texture in the parts that are known.

**Archive.** A `.dat` file is a chain of entries: the name with a zero byte at its end, the size in four bytes, then the data. The data is combined with the entry's own name by exclusive or, byte by byte, with the name repeated.

## Open questions and notes

- The sizes were checked on paper with the figures that the topic gives for one file: 120 points and 197 triangles put the triangles at 0x5C5, the texture coordinates at 0xF01 and the end at 0x2179, as it says there.
- The import script does not turn v round; whether v runs up or down was not said.
- The people in the topic found names of bones in the game's `.skl` files and moving parts in `.anm` files. Neither is described. A question about the `.cgo` files stayed without an answer.
- Not known: the 26 bytes after the mark, which way the axes point, and which side of a triangle is the front.

## Sources

- [dino and aliens msh files](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/dino%20and%20aliens%20msh%20files_9385.md)
- [Dino and Aliens](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Dino%20and%20Aliens_9178.md)
