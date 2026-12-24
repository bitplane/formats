---
id: effectcraft-ecproj
name: "EffectCraft project"
also_known_as: []
kinds: ["animation"]
extensions: ["ecproj", "ecprojx"]
mime_types: []
platforms: ["Windows", "macOS", "Linux", "web browser"]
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

# EffectCraft project

The project format of EffectCraft, an open program for moving graphics and effects in the manner of After Effects. A file is one JSON text with the compositions and their layers. Pictures and films are not in the file; it only says where they are.

## How to recognise it

A JSON object that begins with `savedBy` (the version of the program) or, in older files, with `schema`.

## Versions and variants

| Schema | What changed |
|---|---|
| 1 | the first one; converted when it is opened |
| 2 | effects on text and shape layers count their positions from the upper left of the composition |

`.ecprojx` holds the same object as XML.

## What opens it

| Program | What it does |
|---|---|
| [EffectCraft](https://github.com/storytold/effectcraft) (Rust) | reads and writes; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The shared library for EffectCraft files](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/ecproj-format/src/lib.rs) and [its description](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/ecproj-format/README.md): the outer form. The repository has instructions for AI assistants (`CLAUDE.md`, `AGENTS.md`), and some commits are marked as written with one.
- [EffectCraft's project](https://github.com/storytold/effectcraft/blob/2a24a6de40d9b8b9e00ec6bcf0aec9dddbeb4dcd/crates/project/src/lib.rs), [its items](https://github.com/storytold/effectcraft/blob/2a24a6de40d9b8b9e00ec6bcf0aec9dddbeb4dcd/crates/project/src/item.rs), [compositions](https://github.com/storytold/effectcraft/blob/2a24a6de40d9b8b9e00ec6bcf0aec9dddbeb4dcd/crates/project/src/comp.rs) and [layers](https://github.com/storytold/effectcraft/blob/2a24a6de40d9b8b9e00ec6bcf0aec9dddbeb4dcd/crates/project/src/layer.rs): every field.

## Samples

None recorded yet.

## Original software

- [EffectCraft on GitHub](https://github.com/storytold/effectcraft), Apache licence.

## Related formats

- [AniCraft project](../a/anicraft.md), [PhotoCraft project](../p/photocraft-pcraft.md): by the same makers.

## Technical specification

**Outer form.** One JSON object in UTF-8, without a line break at the end, either indented by two spaces or on one line. The fields are `savedBy`, the state of the windows (`activeComp`, `openComps`, `compTimes`, each only if not empty), `schema`, `settings`, `items`, `next_id` and the list for the final rendering.

**Items.** `items` holds everything by number: folders, compositions, footage and plain colour areas.

**Composition.** Width, height, shape of the pixels, frames per second, duration, background, the work area, layers, markers, and settings for motion blur and 3D.

**Layer.** A name, a source, start, in and out point, stretch, switches, blend mode, a matte, a parent and a tree of properties with their key frames. The source is footage, another composition, a plain colour area, text, a shape, nothing, a camera, a light, a 3D model or a simple 3D body.

## Open questions and notes

- The XML form was not looked at in detail.
- The program is from 2026 and still changing, so the fields may change too.

## Sources

- [The shared library for EffectCraft files](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/ecproj-format/src/lib.rs)
- [its description](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/ecproj-format/README.md)
- [EffectCraft's project](https://github.com/storytold/effectcraft/blob/2a24a6de40d9b8b9e00ec6bcf0aec9dddbeb4dcd/crates/project/src/lib.rs)
- [its items](https://github.com/storytold/effectcraft/blob/2a24a6de40d9b8b9e00ec6bcf0aec9dddbeb4dcd/crates/project/src/item.rs)
- [compositions](https://github.com/storytold/effectcraft/blob/2a24a6de40d9b8b9e00ec6bcf0aec9dddbeb4dcd/crates/project/src/comp.rs)
- [layers](https://github.com/storytold/effectcraft/blob/2a24a6de40d9b8b9e00ec6bcf0aec9dddbeb4dcd/crates/project/src/layer.rs)
