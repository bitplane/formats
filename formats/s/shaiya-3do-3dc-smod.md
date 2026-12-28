---
id: shaiya-3do-3dc-smod
name: "Shaiya models (3DO, 3DC, SMOD)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["3do", "3dc", "smod"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer"]
---

# Shaiya models (3DO, 3DC, SMOD)

Three simple mesh formats of the online game Shaiya. `.3do` has one mesh, `.3dc` one with bones, `.smod` several, each with its own texture.

## How to recognise it

There are no signatures. The reader goes by the ending of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis with the [plugin by finale00](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_ShaiyaOnline.py) | reads all three |
| [Parsec](https://github.com/matigramirez/Parsec/tree/e5cbc6d72367a4796bad080e4b34edf3c9cc96b8), a library in C# | reads and writes all three |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Noesis plugin `fmt_ShaiyaOnline.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_ShaiyaOnline.py)
- [Source of Parsec](https://github.com/matigramirez/Parsec/tree/e5cbc6d72367a4796bad080e4b34edf3c9cc96b8/src/Parsec/Shaiya), folders `3do`, `3dc` and `Smod`

## Samples

- [Test files of Parsec](https://github.com/matigramirez/Parsec/tree/e5cbc6d72367a4796bad080e4b34edf3c9cc96b8/tests/Parsec.Tests/Shaiya): the folders `3DC` and `3DO`, with files such as `Mob_Fox_01.3DC` and `01211.3DO`

## Original software

- [Aeria Games Sampler 2009, in German](https://archive.org/details/aeria-games-sampler-german) (Windows): a disc with Shaiya in German and French

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first and 4 bytes, point numbers 2 bytes. Coordinates are floating point. A name is its length (4 bytes) and the letters. A mesh is the number of points, the points, the number of triangles and three point numbers for each triangle.

**`.3do`:** a name, taken for that of the texture, and one mesh.

**`.3dc`:** a version number, the number of bones, a matrix of 16 numbers for each, and one mesh. Parsec knows two versions: 444 for the game from its episode 6 on, and any other number, written as 0, for the older one. In some files the number of bones is missing, and the points come right after the first number. The plugin tries the first way, and if it fails, the second.

**`.smod`:** the centre (12 bytes), a radius (4 bytes) and two corners of a box (24 bytes), then the number of meshes. For each a name of its texture and the mesh. Next come two corners of the box for collisions (24 bytes), the number of collision meshes, and these meshes. Their points have only a place, 12 bytes. The plugin stops after the second box; the names of these parts are from Parsec.

The points differ:

| Ending | Size | Place | Normal | Place on the texture |
|---|---|---|---|---|
| `.3do` | 32 | 0 | 12 | 24 |
| `.3dc`, older | 40 | 0 | 20 | 32 |
| `.3dc`, version 444 | 48 | 0 | 28 | 40 |
| `.smod` | 36 | 0 | 12 | 28 |

In the older `.3dc`, the weight of the first bone stands at 12 (floating point), three bone numbers of 1 byte at 16, and an unknown byte at 19. Version 444 has the weights of three bones at 12, and the bone numbers at 24. In `.smod` a bone number stands at 24 (4 bytes). This is from Parsec; the plugin doesn't use these bytes. For `.3do` and `.3dc` the plugin takes a texture with the name of the file and the ending `.dds`.

## Open questions and notes

- The plugin knows only the older `.3dc` with points of 40 bytes. The two readers agree on the parts that both read, except that Parsec always expects a number of bones in `.3dc`.

## Sources

- Date: no source
- [Noesis plugin `fmt_ShaiyaOnline.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_ShaiyaOnline.py)
- [Parsec](https://github.com/matigramirez/Parsec/tree/e5cbc6d72367a4796bad080e4b34edf3c9cc96b8/src/Parsec/Shaiya), a library that reads and writes the files of Shaiya
