---
id: soul-of-the-ultimate-nation-wzm
name: "Soul of the Ultimate Nation model (WZM, WZA)"
also_known_as: ["SUN Online WZM"]
kinds: ["3D model or scene", "animation"]
extensions: ["wzm", "wza"]
mime_types: []
platforms: ["Windows"]
developers: ["Webzen"]
first_released: "<=2007"
date_basis: "sourced limit: the year the game was released"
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

# Soul of the Ultimate Nation model (WZM, WZA)

Models (`.wzm`) and movements (`.wza`) of the online game Soul of the Ultimate Nation, also called SUN.

## How to recognise it

A `.wzm` file begins with `WZMD` and a version number of 2 bytes between 112 and 120.

## Versions and variants

| Version | What is known |
|---|---|
| 112 | rotations of the bones are three angles |
| 113, 114 | rotations are quaternions |
| 117, 118, 119 | the corners have four more bytes, and a byte is added at the start of the mesh; 119 has 2 more bytes in every transform |
| 120 | no filling bytes after the version |

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts models and movements with a plug-in |
| Script for Blender 2.49 by Szkaradek123 | read shapes, texture coordinates and bones; offered in the forum topic below (not opened) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Template for the 010 Editor by MrMoonKr, 2011: `SunTemplateWZM.bt` and `SunTemplateCommon.bt` in the [archive of the project gamefileformat](https://storage.googleapis.com/google-code-archive-source/v2/code.google.com/gamefileformat/source-archive.zip)
- Plug-in for Noesis: [`fmt_SUN_wzm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/demonsangel/fmt_SUN_wzm.py)
- Forum topic of 2011 and 2012 in which both were made (copy of the XeNTaX forum): [Soul of the Ultimate Nation Model Format](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Soul%20of%20the%20Ultimate%20Nation%20Model%20Format_6155.md)

## Samples

None recorded yet.

## Original software

- [S.U.N. Classic](https://sunclassic.webzen.com/en/support/download), Windows, the maker's present version of the game, free. Whether it still has these files is unproven

Archive.org has only films about the game.

## Related formats

None known.

## Technical specification

Low byte first. A text is a length of 1 byte and the characters.

The file begins with `WZMD`, the version (2 bytes) and, except in version 120, a length of 2 bytes with that many filling bytes. Then blocks follow: number (2 bytes), size with these 6 bytes (4 bytes), data.

| Block | Holds |
|---|---|
| 47066 | skeleton |
| 47057 | mesh |
| 47058 | further weights; a size of 8 means there are none |

**Skeleton:** number of bones (1 byte); a number that is 1 byte up to version 112, 2 bytes up to 118 and 2 bytes per bone after that; a float. Then for each bone its parent (1 byte) and its name. From version 114 on a number of 4 bytes follows; if it is 1, versions 114 and 118 have 4 more bytes. Last comes a transform per bone: position (3 floats) and rotation (4 floats, a quaternion; in version 112 three angles in radians). In version 119 each transform begins with 2 more bytes.

**Mesh:** number of positions (4 bytes); each position is a bone number (2 bytes) and 3 floats. Versions 117 to 119 have 1 more byte here. Then the number of parts (1 byte) and the number of all corners (4 bytes).

Each part: (from version 117: 4 bytes), name of the texture, name of the gloss texture, 4 bytes, 1 byte, number of corners, number of triangles (4 bytes each), the corners, the triangles (3 numbers of 4 bytes), (from version 118: 4 bytes).

A corner:

| Size | Meaning |
|---|---|
| 2 | bone; a negative number points into the further weights: -1 is the first entry |
| 4 | number of the position |
| 12 | normal, 3 floats |
| 4 or 8 | not certain: 4 bytes with sign, 8 from version 117 on |
| 12 | tangent, 3 floats |
| 1 | not known |
| 8 | texture coordinates, 2 floats |

**Further weights:** a count of 2 bytes, then for each entry the number of bones (1 byte) and for each bone its number (1 byte) and its weight (float).

**`.wza`:** 4 bytes, version (2 bytes), 10 bytes, number of bones (1 byte), number of frames (1 byte up to version 112, 2 bytes up to 118, from 119 on 2 bytes for each bone), 4 bytes. Then parent and name of each bone, from version 114 a number of 4 bytes, and the transforms: frame by frame a position and a quaternion for every bone. If the number was 1, every frame begins with 4 more bytes. In version 119 the order is bone by bone, and it is each transform that begins with 2 more bytes.

## Open questions and notes

- The template knows versions 112, 113, 118 and 119 of the mesh; the others rest on the plug-in alone.
- The template calls the 4 or 8 bytes after the normal bone numbers and weights. The plug-in doesn't use them and takes the weights from the block of further weights.
- The plug-in turns every quaternion round before use, so the file seems to store the opposite rotation. Its author wrote in the forum that skeletons of version 112 don't come out right.
- The files of the game lie in an archive `.wpk`; a member of the forum says that its content is hidden with a simple XOR.
- The transforms of version 114 in the skeleton and the movements of versions 113 and 114 were not compared with a file.

## Sources

- Date: <https://en.wikipedia.org/wiki/Soul_of_the_Ultimate_Nation>
- [archive of the project gamefileformat](https://storage.googleapis.com/google-code-archive-source/v2/code.google.com/gamefileformat/source-archive.zip)
- [`fmt_SUN_wzm.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/demonsangel/fmt_SUN_wzm.py)
- [Soul of the Ultimate Nation Model Format](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Soul%20of%20the%20Ultimate%20Nation%20Model%20Format_6155.md)
