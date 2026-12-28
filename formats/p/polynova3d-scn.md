---
id: polynova3d-scn
name: "PolyNova3D scene"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["scn"]
mime_types: []
platforms: ["Amiga", "Windows"]
developers: ["NovaCoder"]
first_released: "<=2025"
date_basis: "sourced limit: version 1.30 of 3D Object Converter, April 2025"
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

# PolyNova3D scene

Scenes for PolyNova3D, a small open 3D engine for the Amiga.

## How to recognise it

Plain text with blocks that begin with a word in square brackets, such as `[definition]` or `[object]`, and have their content between braces.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PolyNova3D (Amiga, open source) | draws it |
| 3D Object Converter (Windows, closed) | reads or writes it, by its history |

This comes from the tool's own source, documentation or format list.

## Documentation

- [Reader of PolyNova3D](https://raw.githubusercontent.com/NovaCoderX/PolyNova3D/144f4390cd42dcdf73b3e5b31e15dace4f8a98cf/scene_defintion.cpp)
- [History of 3D Object Converter](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

- [lights.scn](https://raw.githubusercontent.com/NovaCoderX/PolyNova3D/144f4390cd42dcdf73b3e5b31e15dace4f8a98cf/bin/lights.scn), a scene that comes with the engine. It was read for this page

## Original software

- [PolyNova3D](https://aminet.net/package/gfx/3d/PolyNova3D), Amiga, 2026, at Aminet. The file `lights.scn` is in it. It was not opened for this page.

## Related formats

None known.

## Technical specification

| Block | Entries |
|---|---|
| `[definition]`: a shape | `<defname>`, `<vertices>`, `<triangles>`, `<scaling>` |
| `[object]`: a shape put into the scene | `<object_name>`, `<definition>`, `<position>`, `<rotation>`, `<visible>`, `<solid>` |
| `[player_head]`: the view | `<max_lookup_angle>` and others |

A vertex is written `x,y,z`. A triangle is `a,b,c:r,g,b`: three vertex numbers and its colour. Switches are `YES` or `NO`.

## Open questions and notes

None recorded yet.

## Sources

- [Reader of PolyNova3D](https://raw.githubusercontent.com/NovaCoderX/PolyNova3D/144f4390cd42dcdf73b3e5b31e15dace4f8a98cf/scene_defintion.cpp)
- [History of 3D Object Converter](http://3dconverter.synology.me/3doc/history-h.html)
