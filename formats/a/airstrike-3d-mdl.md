---
id: airstrike-3d-mdl
name: "AirStrike 3D model (MDL)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["mdl"]
mime_types: []
platforms: ["Windows"]
developers: ["DivoGames"]
first_released: "2002"
date_basis: "sourced: the demo of AirStrike 3D, 2002"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# AirStrike 3D model (MDL)

The 3D models of the helicopter games AirStrike 3D, AirStrike II and AirStrike II: Gulf Thunder of DivoGames.

## How to recognise it

The file begins with the letters `MDL!`, followed by a version number of 4 bytes, low byte first. The editor below knows version 2.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.mdl` | loads | shapes, materials, texture coordinates | 8.0, April 2021 |

## What opens it

| Program | What it does |
|---|---|
| [AirStrike 3D Map Studio](https://github.com/alfypeol/AirStrikeStudio/blob/ac05ad04ef0a22925def8d31f28956845393cc43/AirstrikeMapStudio/AirstrikeMapStudio/ModelViewer.cs) (Windows, C#, MIT licence) | shows version 2 |
| 3D Object Converter (Windows, closed) | reads it, by its list |

## Documentation

No description in words was found; the source of the editor is the best one.

- AirStrike 3D Map Studio, [`ModelViewer.cs`](https://github.com/alfypeol/AirStrikeStudio/blob/ac05ad04ef0a22925def8d31f28956845393cc43/AirstrikeMapStudio/AirstrikeMapStudio/ModelViewer.cs)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

- [Four example models](https://github.com/alfypeol/AirStrikeStudio/tree/ac05ad04ef0a22925def8d31f28956845393cc43/docs/examples/models) of the editor, each with a texture and a picture; made for the editor, not taken from the games

## Original software

- [AirStrike 3D demo](https://archive.org/details/as3d_demo), archive.org, 2002
- [AirStrike 2 demo](https://archive.org/details/Airstrike2), archive.org, 2004
- [AirStrike II: Gulf Thunder](https://archive.org/details/as2gt), archive.org, image of the CD, 2005

They were not opened for this page.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `MDL!` |
| 4 | 4 | version, 2 |
| 8 | 68 | not written down here |
| 76 | 4 | number of points |
| 80 | 4 | number of texture points |
| 84 | 4 | number of triangles |

This is what the editor checks first. Points and texture points are numbered apart from each other. The rest was not written down here.

## Open questions and notes

The files were not opened for this page. The list of the site awesome-game-file-format-reversing names two more tool collections for the series, [as3dtools](https://github.com/modeco80/as3dtools) among them; they were not studied.

The name was searched for by itself on archive.org, the code on GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [`ModelViewer.cs`](https://github.com/alfypeol/AirStrikeStudio/blob/ac05ad04ef0a22925def8d31f28956845393cc43/AirstrikeMapStudio/AirstrikeMapStudio/ModelViewer.cs)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
