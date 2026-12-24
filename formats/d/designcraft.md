---
id: designcraft
name: "DesignCraft document"
also_known_as: ["DCDOC"]
kinds: ["document, catalogue or container"]
extensions: ["designcraft", "dcdoc"]
mime_types: ["application/vnd.designcraft+zip"]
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

# DesignCraft document

The document format of DesignCraft, an open page layout program. A file is a ZIP archive with the description of the pages in JSON, the pictures placed on them, and a picture of the first page.

## How to recognise it

A ZIP archive whose first entry is called `mimetype`, is not packed, and holds `application/vnd.designcraft+zip`. Older files lack that entry; they are known by their entry `document.json`. The oldest files are a single JSON text.

## Versions and variants

| Version | What it adds |
|---|---|
| 1 | assumed when no version is given |
| 2 | the normal version |
| 3 | embedded EPS pictures |
| 4 | layer choices for placed pictures and PDF pages |
| 5 | linked pictures with a small stand-in picture in the file |

The program writes the lowest version that is enough for the document.

## What opens it

| Program | What it does |
|---|---|
| [DesignCraft](https://github.com/storytold/designcraft) (Rust) | reads and writes; public source |
| [QuickLook](https://github.com/QL-Win/QuickLook/blob/ec269de31438a127cddd52caf1e247dc10118f8b/QuickLook.Plugin/QuickLook.Plugin.ThumbnailViewer/Providors/CraftProvider.cs) (Windows) | shows the picture of the first page; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The shared library for DesignCraft files](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/designcraft-format/src/lib.rs): versions, names and the conversion of old files. The repository has instructions for AI assistants (`CLAUDE.md`, `AGENTS.md`), and some commits are marked as written with one.
- [The shared library for the ZIP archive](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/document-bundle/src/lib.rs): entries, their order and the limits of the reader.
- [DesignCraft's document](https://github.com/storytold/designcraft/blob/9d5e73fc563ee43ed9db31c3d8a4c9e69ae44316/crates/doc/src/lib.rs) and [its page items](https://github.com/storytold/designcraft/blob/9d5e73fc563ee43ed9db31c3d8a4c9e69ae44316/crates/doc/src/item.rs): every field.
- [QuickLook's preview reader](https://github.com/QL-Win/QuickLook/blob/ec269de31438a127cddd52caf1e247dc10118f8b/QuickLook.Plugin/QuickLook.Plugin.ThumbnailViewer/Providors/CraftProvider.cs): takes only the finished picture out of the archive. This repository has a file for AI agents (`AGENTS.md`), and some commits are marked as written with one.

## Samples

None recorded yet.

## Original software

- [DesignCraft on GitHub](https://github.com/storytold/designcraft), Apache licence.

## Related formats

- [PhotoCraft project](../p/photocraft-pcraft.md), [FigCraft file](../f/figcraft.md), [DeckCraft presentation](../d/deckcraft.md): by the same makers.
- The program also has a book file (`.dcbook`, JSON) and a library file (`.dclib`).

## Technical specification

**Entries of the archive**

| Entry | Content |
|---|---|
| `mimetype` | the file type, not packed |
| `meta.json` | the name `designcraft`, the version and the program that wrote the file |
| `document.json` | the document |
| `preview.png` | the first page as a picture; optional, at most 4 MB |
| `assets/` | the embedded pictures, each named by its number, with an ending that fits its type: `png`, `jpg`, `gif`, `webp`, `tif`, `pdf`, `eps`, `svg` or `bin` |
| `proxies/` | small JPEG or PNG stand-ins for linked pictures |

**Document.** `document.json` has the title, the settings, the spreads (`spreads`), the parent pages (`parents`), layers, texts (`stories`), styles, colours (`swatches`), sections and more. A page item has a number, a name, a layer, a shape, a path, a transformation of six numbers, fill, stroke, corners, opacity, blend mode, effects, text wrap and one content. Texts are kept apart from the frames that show them.

**Pictures.** An embedded picture is found by its number under `assets/`. If a picture has `storage` set to `linked`, the document holds its path, size, time and checksum instead, and the archive only holds the stand-in.

**The oldest form.** One JSON text with the same fields and the pictures inside it in Base64 (`assetData`).

The reader takes at most 100,000 entries, 256 MB of JSON, 1 GB for a picture and 4 GB unpacked in all.

## Open questions and notes

- The program is from 2026 and still changing, so the fields may change too.

## Sources

- [The shared library for DesignCraft files](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/designcraft-format/src/lib.rs)
- [The shared library for the ZIP archive](https://github.com/storytold/craft-libs/blob/1fd98a766da9e9006a2068046a531899a016e1cc/crates/document-bundle/src/lib.rs)
- [DesignCraft's document](https://github.com/storytold/designcraft/blob/9d5e73fc563ee43ed9db31c3d8a4c9e69ae44316/crates/doc/src/lib.rs)
- [its page items](https://github.com/storytold/designcraft/blob/9d5e73fc563ee43ed9db31c3d8a4c9e69ae44316/crates/doc/src/item.rs)
- [QuickLook's preview reader](https://github.com/QL-Win/QuickLook/blob/ec269de31438a127cddd52caf1e247dc10118f8b/QuickLook.Plugin/QuickLook.Plugin.ThumbnailViewer/Providors/CraftProvider.cs)
