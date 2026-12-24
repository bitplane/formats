---
id: photocraft-pcraft
name: "PhotoCraft project"
also_known_as: []
kinds: ["raster and vector"]
extensions: ["pcraft"]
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

# PhotoCraft project

The document format of PhotoCraft, an open photo editor. A file is a ZIP archive with a description of the layers in JSON and the pixels in tiles of 256×256. Each tile is named after a checksum of its content, so equal tiles are stored once. The same parts can also lie in a folder instead of a ZIP archive.

## How to recognise it

A ZIP archive with an entry `manifest.json` that has a `format_version`, and entries under `tiles/` that end in `.zst`.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| 1 | The only version so far | the maker's source |

## What opens it

| Program | What it does |
|---|---|
| PhotoCraft (Rust) | reads and writes; public source |
| QuickLook (Windows) | shows the finished picture stored in the file; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PhotoCraft: the `.pcraft` format](https://github.com/storytold/photocraft/blob/8514f6e448e083b0949ae4d168fb1434e7eb3578/book/src/formats/pcraft.md): the entries of the archive and the limits of the reader.
- [PhotoCraft's manifest](https://github.com/storytold/photocraft/blob/8514f6e448e083b0949ae4d168fb1434e7eb3578/crates/format/src/manifest.rs): every field of the document. The repository has files for Claude (`CLAUDE.md`), and about half of the last 300 commits are marked as written with it.
- [The shared library for the outer form](https://github.com/storytold/craft-libs/blob/a9949872bd91ecf6bcec4e86339e3f50ad007fb9/crates/pcraft-format/src/lib.rs): names, checksums and versions; written by the same makers.
- [QuickLook's preview reader](https://github.com/QL-Win/QuickLook/blob/ec269de31438a127cddd52caf1e247dc10118f8b/QuickLook.Plugin/QuickLook.Plugin.ThumbnailViewer/Providors/CraftProvider.cs): takes only the finished pictures out of the archive. This repository has a file for AI agents (`AGENTS.md`), and some commits are marked as written with one.

## Samples

None recorded yet.

## Original software

- [PhotoCraft on GitHub](https://github.com/storytold/photocraft), Apache licence.

## Related formats

- [VectorCraft drawing](../v/vectorcraft-drawing.md), the drawing format of the same makers.

## Technical specification

From the maker's documents and source.

| Entry | Content |
| --- | --- |
| `manifest.json` | `format_version` (1), `generator`, the document, and the names of the preview pictures |
| `tiles/<checksum>.zst` | One tile of 256×256 pixels |
| `blobs/<checksum>.zst` | Other data: colour profiles, Exif data, blocks from Photoshop files, embedded pictures |
| `thumb.png` | Finished picture, at most 256 pixels on the longer side |
| `composite/preview.png` | The same, at most 1,024 pixels |
| `composite/full.png` | The same in full size; only if the user asked for it |
| `save.lock` | Empty; only in the folder form |

The three PNG pictures have 8 bits per channel with opacity, whatever the document has.

**Tiles.** The checksum is BLAKE3 over the unpacked bytes, in hexadecimal; the data are packed with Zstandard. Unpacked, the channels of a pixel stand next to each other, low byte first.

**Surface.** A layer's pixels are described by a pixel format (colour mode, 8-bit, 16-bit or 32-bit float samples, with or without opacity), a default pixel as hexadecimal bytes, and a list of tiles with column, row and checksum. Where no tile is listed, the default pixel applies.

**Document.** Name, size, resolution, colour mode, depth, colour profile, then the layers from the bottom to the top, extra channels, guides, paths and more. A layer has visibility, locks, blend mode, opacity, masks, effects and one content: pixels, group, adjustment, fill, text, shape, embedded or linked picture, or filter. Groups can be nested up to 100 levels.

## Open questions and notes

- The makers call the program an early test version, so the fields may still change.

## Sources

- [PhotoCraft's list of pixel formats](https://github.com/storytold/photocraft/blob/8514f6e448e083b0949ae4d168fb1434e7eb3578/crates/color/src/lib.rs)
- [PhotoCraft: the `.pcraft` format](https://github.com/storytold/photocraft/blob/8514f6e448e083b0949ae4d168fb1434e7eb3578/book/src/formats/pcraft.md)
- [PhotoCraft's manifest](https://github.com/storytold/photocraft/blob/8514f6e448e083b0949ae4d168fb1434e7eb3578/crates/format/src/manifest.rs)
- [The shared library for the outer form](https://github.com/storytold/craft-libs/blob/a9949872bd91ecf6bcec4e86339e3f50ad007fb9/crates/pcraft-format/src/lib.rs)
- [QuickLook's preview reader](https://github.com/QL-Win/QuickLook/blob/ec269de31438a127cddd52caf1e247dc10118f8b/QuickLook.Plugin/QuickLook.Plugin.ThumbnailViewer/Providors/CraftProvider.cs)
