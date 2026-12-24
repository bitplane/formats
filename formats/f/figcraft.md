---
id: figcraft
name: "FigCraft file"
also_known_as: []
kinds: ["vector"]
extensions: ["figcraft"]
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

# FigCraft file

The file format of FigCraft, an open program for designing screens and drawing boards together. A file is a ZIP archive with the drawing in JSON, the pictures, and optionally older versions, branches and a published library.

## How to recognise it

A ZIP archive with an entry `document.json` that begins with `"format":"figcraft"` and a version. The JSON text alone, without an archive, is also a valid file.

## Versions and variants

Only version 1 exists so far. A file with a higher version is refused.

## What opens it

| Program | What it does |
|---|---|
| [FigCraft](https://github.com/storytold/figcraft) (Rust) | reads and writes; public source |
| [QuickLook](https://github.com/QL-Win/QuickLook/blob/ec269de31438a127cddd52caf1e247dc10118f8b/QuickLook.Plugin/QuickLook.Plugin.ThumbnailViewer/Providors/CraftProvider.cs) (Windows) | shows the small picture stored in the file; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The shared library for FigCraft files](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/figcraft-format/src/lib.rs) and [its part for libraries](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/figcraft-format/src/library.rs): names, versions, branches and limits. The repository has instructions for AI assistants (`CLAUDE.md`, `AGENTS.md`), and some commits are marked as written with one.
- [FigCraft's own reader and writer](https://github.com/storytold/figcraft/blob/cfd7c5cc920a0f8304ec4e747b1c5d0033cdf5d9/crates/format/src/lib.rs)
- [FigCraft's document](https://github.com/storytold/figcraft/blob/cfd7c5cc920a0f8304ec4e747b1c5d0033cdf5d9/crates/doc/src/lib.rs) and [its nodes](https://github.com/storytold/figcraft/blob/cfd7c5cc920a0f8304ec4e747b1c5d0033cdf5d9/crates/doc/src/node.rs): every field.
- [QuickLook's preview reader](https://github.com/QL-Win/QuickLook/blob/ec269de31438a127cddd52caf1e247dc10118f8b/QuickLook.Plugin/QuickLook.Plugin.ThumbnailViewer/Providors/CraftProvider.cs): takes only the finished picture out of the archive. This repository has a file for AI agents (`AGENTS.md`), and some commits are marked as written with one.

## Samples

None recorded yet.

## Original software

- [FigCraft on GitHub](https://github.com/storytold/figcraft), Apache licence.

## Related formats

- [Figma FIG](../f/figma-fig.md) and [Sketch](../s/sketch.md): FigCraft imports both.
- [PhotoCraft project](../p/photocraft-pcraft.md), [DesignCraft document](../d/designcraft.md), [DeckCraft presentation](../d/deckcraft.md): by the same makers.

## Technical specification

**Entries of the archive**

| Entry | Content |
|---|---|
| `document.json` | the drawing |
| `images/<checksum>` | the pictures, named by their SHA-256 checksum |
| `thumbnail.png` | a small picture; optional |
| `versions/index.json` | the list of older versions, the oldest first: number, name, description, time, whether it was made automatically, and its pictures |
| `versions/<id>.json` | an older version, in the form of `document.json` |
| `branches/index.json` | the list of branches with name, time, state (active, merged or archived) and pictures |
| `branches/<id>/base.json`, `head.json` | the state at which the branch began, and its present state |
| `library/manifest.json`, `document.json`, `images/` | a published library of components, styles and variables |

**Head of `document.json`.** `format`, `version` and `imageIndex`, a list of the pictures with checksum, width and height. The fields of the drawing follow in the same object.

**Drawing.** `pages` is a list of node numbers, and `nodes` holds all nodes by number. `kind` says whether the file is a design or a board. A node has a name, a parent, children, a transformation, width, height, opacity, blend mode, fills, strokes, effects, corners and rules for the layout. Its kind is one of: page, frame, group, section, rectangle, ellipse (with start, sweep and inner radius), polygon, star, line, vector, text, boolean operation, component, set of components, instance or slice.

**Ways to save room.** Fields with their normal value are left out. An instance of a component writes only what differs from its source. Vector shapes that occur several times are written once in a table `vectors`.

Damaged parts are skipped or repaired when the file is read.

## Open questions and notes

- The program is from 2026 and still changing, so the fields may change too.

## Sources

- [The shared library for FigCraft files](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/figcraft-format/src/lib.rs)
- [its part for libraries](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/figcraft-format/src/library.rs)
- [FigCraft's own reader and writer](https://github.com/storytold/figcraft/blob/cfd7c5cc920a0f8304ec4e747b1c5d0033cdf5d9/crates/format/src/lib.rs)
- [FigCraft's document](https://github.com/storytold/figcraft/blob/cfd7c5cc920a0f8304ec4e747b1c5d0033cdf5d9/crates/doc/src/lib.rs)
- [its nodes](https://github.com/storytold/figcraft/blob/cfd7c5cc920a0f8304ec4e747b1c5d0033cdf5d9/crates/doc/src/node.rs)
- [QuickLook's preview reader](https://github.com/QL-Win/QuickLook/blob/ec269de31438a127cddd52caf1e247dc10118f8b/QuickLook.Plugin/QuickLook.Plugin.ThumbnailViewer/Providors/CraftProvider.cs)
