---
id: eternal-lands-e3d
name: "Eternal Lands model (E3D)"
also_known_as: ["E3D", "e3dx"]
kinds: ["3D model or scene"]
extensions: ["e3d"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["Radu Privantu"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Eternal Lands model (E3D)

Models that don't move, from the online game Eternal Lands. Its characters are animated through another library, Cal3D.

## How to recognise it

`65 33 64 78` ("e3dx") at the start, then the version as four bytes: `01 00 00 00` or `01 01 00 00`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Eternal Lands | the client of the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Eternal Lands: the structures](https://github.com/raduprv/Eternal-Lands/blob/6b94ed7601da4092a57ee24489da447b7af9eca1/io/e3d_io.h)
- [Eternal Lands: the reader](https://github.com/raduprv/Eternal-Lands/blob/6b94ed7601da4092a57ee24489da447b7af9eca1/io/e3d_io.c)
- [Eternal Lands: the header that several of its formats share](https://github.com/raduprv/Eternal-Lands/blob/6b94ed7601da4092a57ee24489da447b7af9eca1/io/elc_io.c)

## Samples

None recorded yet.

## Original software

- [Eternal Lands](http://www.eternal-lands.com/)

## Related formats

None known.

## Technical specification

Numbers are little-endian. The first header is:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | "e3dx" |
| 4 | 4 | version |
| 8 | 16 | MD5 of everything from the second header to the end of the file |
| 24 | 4 | position of the second header |

The game refuses a file when the MD5 is wrong. The second header is:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of vertices |
| 4 | 4 | size of a vertex |
| 8 | 4 | position of the vertices |
| 12 | 4 | number of indices |
| 16 | 4 | size of an index |
| 20 | 4 | position of the indices |
| 24 | 4 | number of materials |
| 28 | 4 | size of a material |
| 32 | 4 | position of the materials |
| 36 | 1 | what a vertex has: 1 normal, 2 tangent, 4 second texture position, 8 colour |
| 37 | 1 | how it is stored: 1 position as half floats, 2 texture position as half floats, 4 second texture position as half floats, 8 packed normals, 16 indices of 16 bits |
| 38 | 2 | not used |

In version 1.0 the bit for the normal has the opposite meaning, there are no colours, and the second byte counts as 0.

A **vertex** has, in this order: texture position, second texture position, normal, tangent, position, colour (4 bytes). Only the first and the position are always there. A number is a float unless the second byte says otherwise.

A **material** is:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | flags: 1 means that the texture has transparent parts |
| 4 | 128 | file name of the texture |
| 132 | 12 | least x, y and z |
| 144 | 12 | greatest x, y and z |
| 156 | 4 | lowest vertex number used |
| 160 | 4 | highest vertex number used |
| 164 | 4 | first index |
| 168 | 4 | number of indices |

With a second texture position, 128 bytes with the name of a second texture follow.

## Open questions and notes

No reader apart from the game was searched for.

## Sources

- [Eternal Lands: the structures](https://github.com/raduprv/Eternal-Lands/blob/6b94ed7601da4092a57ee24489da447b7af9eca1/io/e3d_io.h)
- [Eternal Lands: the reader](https://github.com/raduprv/Eternal-Lands/blob/6b94ed7601da4092a57ee24489da447b7af9eca1/io/e3d_io.c)
- [Eternal Lands: the header that several of its formats share](https://github.com/raduprv/Eternal-Lands/blob/6b94ed7601da4092a57ee24489da447b7af9eca1/io/elc_io.c)
