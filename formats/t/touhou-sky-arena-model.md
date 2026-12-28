---
id: touhou-sky-arena-model
name: "Touhou Sky Arena model (MDL)"
also_known_as: ["MBS MODEL"]
kinds: ["3D model or scene"]
extensions: ["mdl"]
mime_types: []
platforms: ["Windows"]
developers: ["Area-Zero"]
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

# Touhou Sky Arena model (MDL)

Models of Touhou Sky Arena, a fighting game with flying figures by a small Japanese group.

## How to recognise it

The file starts with the text `MBS MODEL VER 0.01 FILE`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows the meshes with their materials, with a plug-in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_TouhouSkyArena_mdl.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_TouhouSkyArena_mdl.py)
- Forum topic of 2011 and 2012, in which the format was worked out: [Touhou Sky arena](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Touhou%20Sky%20arena_7835.md)

## Samples

None recorded yet.

## Original software

- [Touhou Sky Arena](https://archive.org/details/area-zero-touhou-sky-arena-classic-r-8-2011-standalone-installer), Area-Zero, Windows: installers of the first game (Classic R8, 2011) and of the later Hayate (2011), Kurenai (2012) and Matsuri (2013)
- [Touhou Sky Arena: Kurenai](https://archive.org/details/touhou-sky-arena-kurenai-japan), Windows, disc image

## Related formats

None known.

## Technical specification

Numbers have 4 bytes and the low byte first. After the 23 letters of the mark come blocks. Each starts with its kind and its size.

| Kind | Content |
|---|---|
| −1 | an end mark |
| 0 | start of a mesh, with its name |
| 1 | corners: their number, a number not known, then 48 bytes for each |
| 2 | corner numbers: how many, then 4 bytes each; after them the number of materials, and for each the first corner number and how many belong to it |
| 3 | number of materials |
| 4 | material: name, 16 floating-point numbers, five numbers, length and name of the texture; the plug-in then skips two numbers, which it notes as the head of another block |
| 5 | texture |
| 7 | bones with names and parents |
| 8, 9, 10 | movements and other data |

A corner has:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | position |
| 12 | 12 | normal |
| 24 | 8 | texture coordinates |
| 32 | 16 | not known |

## Open questions and notes

- According to the topic the sizes in the blocks 0 and 3 don't fit what follows.
- The blocks 5 and 7 to 10 are described from the topic. The plug-in doesn't use them.

## Sources

- Date: <https://www.siliconera.com/?p=650221>
- [`fmt_TouhouSkyArena_mdl.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_TouhouSkyArena_mdl.py)
- [Touhou Sky arena](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Touhou%20Sky%20arena_7835.md)
