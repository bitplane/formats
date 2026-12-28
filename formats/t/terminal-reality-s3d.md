---
id: terminal-reality-s3d
name: "Terminal Reality Simple 3D (S3D)"
also_known_as: ["Simple 3D"]
kinds: ["3D model or scene"]
extensions: ["s3d"]
mime_types: []
platforms: ["Windows"]
developers: ["Terminal Reality"]
first_released: "<=2023"
date_basis: "sourced limit: version 10.40 of 3D Object Converter, June 2023"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date"]
---

# Terminal Reality Simple 3D (S3D)

A text form for 3D models, used by the game studio Terminal Reality to bring models in and out of its tools. The editor of the game Nocturne exports it, and there are plug-ins of the studio for 3D Studio Max 2 and 3.

## How to recognise it

A text with comments such as `// vertList: x,y,z` and `// triList: materialIndex,vertices(index, texX, texY)`.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.s3d` | loads | shapes, materials, texture coordinates | 10.40, June 2023 |

## What opens it

| Program | What it does |
|---|---|
| Editor of Nocturne (Windows, closed) | exports it |
| Plug-in for Noesis by Durik256, attached to the forum thread | shows it |
| 3D Object Converter (Windows, closed) | reads it, by its list |

## Documentation

The comments in the file explain it.

- [Nocturne model/anim formats](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Nocturne%20modelanim%20formats_26453.md), forum thread
- [Is it possible to export FLY aircraft for 3D editing?](https://www.avsim.com/forums/topic/88150-is-it-possible-to-export-fly-aircraft-for-3d-editing/), AVSIM forum: also names S3D "Simple 3D"
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

- [Fly! II](https://archive.org/details/Fly_II)
- [4x4 Evo](https://archive.org/details/4x-4-evo-win-en-iso-version)

These are games of the studio. They were not opened, so it is not certain that they hold such files.

## Related formats

- [Terminal Reality model (BIN)](../t/terminal-reality-bin-model.md): models of older games of the studio
- [Commander: Conquest of the Americas model (S3D)](../c/commander-conquest-americas-s3d.md): another format with this ending

## Technical specification

A line of the list of points has x, y and z. A line of the list of triangles has the number of the material and then three times the number of a point with its two texture coordinates.

## Open questions and notes

In the game itself Nocturne keeps models in `.dfm` and movements in `.skl` files.

The name was searched for by itself on archive.org, the repositories of GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [Nocturne model/anim formats](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Nocturne%20modelanim%20formats_26453.md)
- [Is it possible to export FLY aircraft for 3D editing?](https://www.avsim.com/forums/topic/88150-is-it-possible-to-export-fly-aircraft-for-3d-editing/)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
