---
id: anicraft
name: "AniCraft project"
also_known_as: []
kinds: ["animation", "vector"]
extensions: ["anicraft"]
mime_types: []
platforms: ["Windows", "macOS", "Linux", "FreeBSD", "web browser"]
developers: ["Storytold (ArtCraft)"]
first_released: "2026"
date_basis: "sourced"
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

# AniCraft project

The project format of AniCraft, an open program for drawn 2D animation in the manner of Adobe Animate. A file is one JSON text with the scenes, layers, key frames, symbols, pictures and sounds.

## How to recognise it

A JSON object that begins with `"format": "anicraft"` and a `version`.

## Versions and variants

| Version | What changed |
|---|---|
| 1 | paths written out in every shape |
| 2 | paths as short SVG texts, kept once in a table |
| 3 | every scene has a name and its own timeline |
| 4 | skeletons that move shapes and symbols together |
| 5 | motion paths with their own timing |
| 6 | motion paths that keep their original time range |

The program writes version 3, or a higher one if the project needs it. It refuses versions that it does not know.

## What opens it

| Program | What it does |
|---|---|
| [AniCraft](https://github.com/storytold/anicraft) (Rust) | reads and writes; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The shared library for AniCraft files](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/anicraft-format/src/lib.rs): the outer form. The repository has instructions for AI assistants (`CLAUDE.md`, `AGENTS.md`), and some commits are marked as written with one.
- [AniCraft's reader and writer](https://github.com/storytold/anicraft/blob/b7c4984d8405c4acc3a69d625372a918288a9334/crates/engine/src/format.rs): the versions.
- [Why version 2 was made](https://github.com/storytold/anicraft/blob/b7c4984d8405c4acc3a69d625372a918288a9334/docs/adr/0003-file-format-v2.md)
- [AniCraft's document](https://github.com/storytold/anicraft/blob/b7c4984d8405c4acc3a69d625372a918288a9334/crates/doc/src/lib.rs), [its pictures](https://github.com/storytold/anicraft/blob/b7c4984d8405c4acc3a69d625372a918288a9334/crates/doc/src/bitmap.rs), [its sounds](https://github.com/storytold/anicraft/blob/b7c4984d8405c4acc3a69d625372a918288a9334/crates/doc/src/sound.rs) and [the table of paths](https://github.com/storytold/anicraft/blob/b7c4984d8405c4acc3a69d625372a918288a9334/crates/doc/src/path_table.rs)

## Samples

None recorded yet.

## Original software

- [AniCraft on GitHub](https://github.com/storytold/anicraft), Apache licence.

## Related formats

- [PhotoCraft project](../p/photocraft-pcraft.md), [EffectCraft project](../e/effectcraft-ecproj.md): by the same makers.

## Technical specification

**Outer form.** The fields are, in this order: `format`, `version`, `generator` (the program that wrote the file), `paths` and `document`. Projects below 1 MB are written with line breaks and indents, larger ones without. The program opens files up to 1 GB.

**Paths.** `paths` is a list of path texts in the form of [SVG](../s/scalable-vector-graphics.md), such as `M0 0L10 0`. A shape names its path by its place in this list, counted from 0.

**Document.** It has the stage (width, height, frames per second, background), the scenes, the library of symbols, the pictures, the sounds, the folders of the library, colours and more.

**Timeline.** Scenes and symbols have a timeline: a list of layers. A layer is of a kind: normal, guide, mask, folder, camera or armature. It holds key frames with a start, a duration and a list of elements, and optionally a tween, a label, a sound and a script. An element has a transformation, a colour change and one content: a shape, an instance of a symbol, text, a camera or a group.

**Shape.** A path with an optional fill and stroke. A fill is a colour, a gradient along a line or around a point, or a picture.

**Pictures and sounds.** Pictures are kept as PNG in Base64, whatever they were before; the longest side is 8,192 pixels. Sounds keep their original data (WAV, Ogg Vorbis or MP3), also in Base64.

## Open questions and notes

- The program is from 2026 and still changing, so the fields may change too.

## Sources

- [The shared library for AniCraft files](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/anicraft-format/src/lib.rs)
- [AniCraft's reader and writer](https://github.com/storytold/anicraft/blob/b7c4984d8405c4acc3a69d625372a918288a9334/crates/engine/src/format.rs)
- [Why version 2 was made](https://github.com/storytold/anicraft/blob/b7c4984d8405c4acc3a69d625372a918288a9334/docs/adr/0003-file-format-v2.md)
- [AniCraft's document](https://github.com/storytold/anicraft/blob/b7c4984d8405c4acc3a69d625372a918288a9334/crates/doc/src/lib.rs)
- [its pictures](https://github.com/storytold/anicraft/blob/b7c4984d8405c4acc3a69d625372a918288a9334/crates/doc/src/bitmap.rs)
- [its sounds](https://github.com/storytold/anicraft/blob/b7c4984d8405c4acc3a69d625372a918288a9334/crates/doc/src/sound.rs)
- [the table of paths](https://github.com/storytold/anicraft/blob/b7c4984d8405c4acc3a69d625372a918288a9334/crates/doc/src/path_table.rs)
