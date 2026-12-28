---
id: dragonborn-knight-model
name: "Dragonborn Knight model (MESH, SKIN, SKEL)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["mesh", "skin", "skel"]
mime_types: []
platforms: ["Android"]
developers: []
first_released: "<=2023"
date_basis: "sourced limit: version 10.40 of 3D Object Converter, June 2023"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["samples", "documentation", "original software", "date"]
---

# Dragonborn Knight model (MESH, SKIN, SKEL)

The 3D models of Dragonborn Knight, a game for Android. Standing things are `.mesh` files; figures are a `.skin` with the shape and a `.skel` with the bones. All lie packed in a `.pak` file.

## How to recognise it

By the ending. No signature was found.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.mesh` | loads | shapes, materials, texture coordinates | 10.40, June 2023 |
| `.skin` with `.skel` | loads | shapes, materials, texture coordinates, bones, bone weights | 10.40, June 2023 |

## What opens it

| Program | What it does |
|---|---|
| Plugin by Durik256 (2023) | shapes, normals, texture coordinates and weights; shown in the thread, no download was seen |
| 3D Object Converter (Windows, closed) | reads it, by its list |

## Documentation

No description was found.

- [.skin/.skel/.anim formats](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/.skin.skel.anim%20formats_26533.md), forum thread
- [decrypt pak file](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/decrypt%20pak%20file_26527.md), forum thread with scripts that unpack the `.pak`
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

None found yet.

## Related formats

None known.

## Technical specification

Nothing is known about the bytes.

## Open questions and notes

The animations are `.anim` files. The maker of 3D Object Converter takes part in the thread and reports that `.mesh` was finished first.

The name was searched for by itself on archive.org, the repositories of GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [.skin/.skel/.anim formats](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/.skin.skel.anim%20formats_26533.md)
- [decrypt pak file](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/decrypt%20pak%20file_26527.md)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
