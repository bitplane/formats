---
id: polytoria-model
name: "Polytoria model (PTMD)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["ptmd"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Polytoria"]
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
needs: ["date"]
---

# Polytoria model (PTMD)

Parts of a game world, with scripts, for Polytoria, a platform where people build 3D games and play them together. The Creator, its building program, imports the file.

## How to recognise it

Two kinds exist. XML starts with `<` (`3C`) or with the byte `EF` of a text mark. The other kind is a ZIP file with `model.ptmodel` and `index.json`.

## Versions and variants

- XML.
- Packed: the ZIP file. Add-ons for the Creator are packed the same way and also have `addonmeta.json`.

## What opens it

| Program | What it does |
|---|---|
| [Polytoria Creator](https://github.com/Polytoria/polytoria-game/tree/5ccb47a43b51d8b55bf2f9266584dfcf24d9e536) | the original program; open source (MPL 2.0) |

## Documentation

- [DatamodelLoader.cs](https://github.com/Polytoria/polytoria-game/blob/5ccb47a43b51d8b55bf2f9266584dfcf24d9e536/Polytoria/scripts/shared/DatamodelLoader.cs): tells the two kinds apart
- [PackedFormat.cs](https://github.com/Polytoria/polytoria-game/blob/5ccb47a43b51d8b55bf2f9266584dfcf24d9e536/Polytoria/scripts/formats/PackedFormat.cs): the ZIP file
- [PolyFormat.cs](https://github.com/Polytoria/polytoria-game/blob/5ccb47a43b51d8b55bf2f9266584dfcf24d9e536/Polytoria/scripts/formats/PolyFormat.cs): the model inside it

## Samples

[MultiTool for Polytoria](https://github.com/real-setyaa/MultiTool-Admin-Systems-for-Polytoria/tree/d9a78c3cb9fc3a4adb5a8b9c760cf4f801ff7ae4) has PTMD files in its folder `Releases`.

## Original software

- [Polytoria Creator, build of 2020](https://archive.org/details/polytoria-creator), for macOS
- [Polytoria Creator 1.4.155](https://archive.org/details/polytoria-creator-windows-1.4.155.7z), February 2026, for Windows
- [Polytoria Creator 1.5.6](https://archive.org/details/polytoria-creator-windows-1.5.6), March 2026, for Windows; the last one before 2.0
- [Polytoria Creator 2.0.0 beta 83](https://archive.org/details/2.0.0-beta-83-creator), April 2026

None of them was opened for this page.

## Related formats

None known.

## Technical specification

From the program's source. In the packed kind, `model.ptmodel` is JSON. If it does not start with `{` (`7B`), it is JSON packed with Zstandard. Linked files lie beside it in the ZIP file, and `index.json` lists them.

## Open questions and notes

- The Creator uses `.poly` for a whole world and `.ptproj` for a project.

## Sources

- Date: no source
- [DatamodelLoader.cs](https://github.com/Polytoria/polytoria-game/blob/5ccb47a43b51d8b55bf2f9266584dfcf24d9e536/Polytoria/scripts/shared/DatamodelLoader.cs)
- [PackedFormat.cs](https://github.com/Polytoria/polytoria-game/blob/5ccb47a43b51d8b55bf2f9266584dfcf24d9e536/Polytoria/scripts/formats/PackedFormat.cs)
- [PolyFormat.cs](https://github.com/Polytoria/polytoria-game/blob/5ccb47a43b51d8b55bf2f9266584dfcf24d9e536/Polytoria/scripts/formats/PolyFormat.cs)
