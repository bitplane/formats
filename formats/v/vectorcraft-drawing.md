---
id: vectorcraft-drawing
name: "VectorCraft drawing"
also_known_as: ["DrawCraft drawing"]
kinds: ["vector"]
extensions: ["vectorcraft", "drawcraft", "vctemplate"]
mime_types: []
platforms: ["macOS", "Windows", "Linux", "FreeBSD", "web browser"]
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

# VectorCraft drawing

The document format of VectorCraft, an open drawing program that was first called DrawCraft. A file is JSON text with the whole drawing, a small preview picture and the pictures used in it. It can be packed with gzip.

## How to recognise it

JSON text that begins with `{` and has `"format":"vectorcraft"`, in old files `"format":"drawcraft"`. A packed file begins 1F 8B.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| 1 | Points of a path are JSON objects | the maker's source |
| 2 | Points are pairs of numbers | the maker's source |
| 3 | Colour profiles; the file may be packed with gzip. The name changes from `drawcraft` to `vectorcraft` | the maker's source |
| 4 | Large pictures and profiles follow the JSON text as plain bytes | the maker's source |
| 5 | Stars that stay editable | the maker's source |
| 6 | Drawing area without limits | the maker's source |
| 7 | Hearts, arrows and gears that stay editable | the maker's source |

## What opens it

| Program | What it does |
|---|---|
| VectorCraft (Rust) | reads and writes; public source |
| QuickLook (Windows) | shows the preview picture stored in the file; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VectorCraft's reader and writer](https://github.com/storytold/vectorcraft/blob/52952121ae3aed337d60a3e414f7670f88c108d2/crates/format/src/lib.rs): what each version holds. The repository has files for Claude (`CLAUDE.md`), and some commits are marked as written with it.
- [The shared library for the outer form](https://github.com/storytold/craft-libs/blob/a9949872bd91ecf6bcec4e86339e3f50ad007fb9/crates/vectorcraft-format/src/lib.rs): the members of the file and the data after the text; written by the same makers.
- [VectorCraft's document](https://github.com/storytold/vectorcraft/blob/52952121ae3aed337d60a3e414f7670f88c108d2/crates/doc/src/lib.rs) and its [kinds of objects](https://github.com/storytold/vectorcraft/blob/52952121ae3aed337d60a3e414f7670f88c108d2/crates/doc/src/node/kind.rs): the fields of the drawing.
- [QuickLook's preview reader](https://github.com/QL-Win/QuickLook/blob/ec269de31438a127cddd52caf1e247dc10118f8b/QuickLook.Plugin/QuickLook.Plugin.ThumbnailViewer/Providors/CraftProvider.cs): takes only the preview out of the file.

## Samples

None recorded yet.

## Original software

- [VectorCraft on GitHub](https://github.com/storytold/vectorcraft), Apache licence.

## Related formats

- [PhotoCraft project](../p/photocraft-pcraft.md), the photo format of the same makers.

## Technical specification

From the maker's source. The text is UTF-8.

| Member | Content |
| --- | --- |
| `format` | `vectorcraft`; the program writes `drawcraft` for versions 1 and 2 |
| `version` | 1 to 7 |
| `generator` | Program and its version |
| `preview` | Small PNG picture |
| `profiles` | ICC colour profiles by name |
| `pdf` | A PDF form of the drawing, if the user asked for it |
| `document` | The drawing |
| `images` | Pictures in the drawing, by key |

**Data members.** Each has `mime`, and either `data` (the bytes as Base64) or `blob` with two numbers, offset and length.

**Bytes after the text.** From version 4 on, a member of 8,192 bytes or more is kept after the JSON text. There the ten bytes 0A 00, `VCBLOBS`, 00 come first. Offsets in `blob` count from the end of these ten bytes. In a packed file they are inside the gzip data.

**Drawing.** Title, units, colour mode, artboards (each a rectangle with a name), layers, and lists of swatches and styles. Layers hold a tree of objects. An object has a `type`: layer, group, path, compound, text, image, symbolinstance, blend, envelope, mesh, repeat, placeddocument, intertwine or rulerguide.

## Open questions and notes

- The preview has at most 256 pixels on its longer side by the shared library; the program's own source allows 1,024.

## Sources

- [VectorCraft's reader and writer](https://github.com/storytold/vectorcraft/blob/52952121ae3aed337d60a3e414f7670f88c108d2/crates/format/src/lib.rs)
- [The shared library for the outer form](https://github.com/storytold/craft-libs/blob/a9949872bd91ecf6bcec4e86339e3f50ad007fb9/crates/vectorcraft-format/src/lib.rs)
- [VectorCraft's document](https://github.com/storytold/vectorcraft/blob/52952121ae3aed337d60a3e414f7670f88c108d2/crates/doc/src/lib.rs)
- [kinds of objects](https://github.com/storytold/vectorcraft/blob/52952121ae3aed337d60a3e414f7670f88c108d2/crates/doc/src/node/kind.rs)
- [QuickLook's preview reader](https://github.com/QL-Win/QuickLook/blob/ec269de31438a127cddd52caf1e247dc10118f8b/QuickLook.Plugin/QuickLook.Plugin.ThumbnailViewer/Providors/CraftProvider.cs)
