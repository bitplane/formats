---
id: materialcraft-mcraft
name: "MaterialCraft package"
also_known_as: []
kinds: ["texture"]
extensions: ["mcraft"]
mime_types: []
platforms: ["Windows", "macOS", "Linux", "FreeBSD", "Web"]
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
needs: ["samples", "specification"]
---

# MaterialCraft package

The package format of MaterialCraft, an open program that builds materials from connected steps. A file is a ZIP archive with one description in SBS, the XML form of Substance Designer, and the pictures and other files that it uses.

## How to recognise it

A ZIP archive with exactly one file ending in `.sbs` in its top folder. MaterialCraft calls it `package.sbs`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [MaterialCraft](https://github.com/storytold/materialcraft) (Rust) | reads and writes; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MaterialCraft's projects](https://github.com/storytold/materialcraft/blob/90845e4bcf67697fbc64daf4b9dc8d2371373ee8/crates/formats/src/project.rs) and [the reader for the archive](https://github.com/storytold/materialcraft/blob/90845e4bcf67697fbc64daf4b9dc8d2371373ee8/crates/formats/src/project/project_archive.rs): entries and limits. The repository has instructions for AI assistants (`CLAUDE.md`, `AGENTS.md`), and some commits are marked as written with one.
- [How MaterialCraft finds the files of a package](https://github.com/storytold/materialcraft/blob/90845e4bcf67697fbc64daf4b9dc8d2371373ee8/crates/formats/src/project/members.rs)

## Samples

None recorded yet.

## Original software

- [MaterialCraft on GitHub](https://github.com/storytold/materialcraft), Apache licence.

## Related formats

- [TextureCraft project](../t/texturecraft-tcraft.md): by the same makers.

## Technical specification

**Archive.** A normal ZIP archive. The top folder has one `.sbs` file, the start of the package. The files it names lie next to it, usually in a folder `resources/`; other packages that it uses are packed too. Names must be plain relative paths with `/`, may occur only once (upper and lower case count as equal), and may not be links.

**Finding a file.** A path in the SBS file is taken relative to that file. If there is no such entry, the program looks for an entry with the same file name in another folder, and takes it if there is only one.

**Limits of the reader.** 100,000 entries, 256 MB for one of them, 1 GB unpacked in all.

**Pictures.** The package mostly holds a recipe, not pixels: the steps and their settings. Pictures occur only as files that a step uses, in their own formats.

The same content can also be kept as loose files in a folder.

## Open questions and notes

- The SBS format itself is not described here.
- The program is from 2026 and still changing, so the fields may change too.
- Still to find: a page about the SBS format inside

## Sources

- [MaterialCraft's projects](https://github.com/storytold/materialcraft/blob/90845e4bcf67697fbc64daf4b9dc8d2371373ee8/crates/formats/src/project.rs)
- [the reader for the archive](https://github.com/storytold/materialcraft/blob/90845e4bcf67697fbc64daf4b9dc8d2371373ee8/crates/formats/src/project/project_archive.rs)
- [How MaterialCraft finds the files of a package](https://github.com/storytold/materialcraft/blob/90845e4bcf67697fbc64daf4b9dc8d2371373ee8/crates/formats/src/project/members.rs)
