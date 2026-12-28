---
id: black-shade-solid
name: "Black Shade model (SOLID)"
also_known_as: ["Black Shades model"]
kinds: ["3D model or scene"]
extensions: ["solid"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["David Rosen"]
first_released: "2002"
date_basis: "sourced: the game was one of the winners of the uDevGame contest of 2002"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Black Shade model (SOLID)

The 3D models of Black Shades, a game by David Rosen, who later made Lugaru. 3D Object Converter calls it "Black Shade".

## How to recognise it

By the ending. No signature was found.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.solid` | loads | shapes, materials | 11.30, April 2025 |

## What opens it

| Program | What it does |
|---|---|
| [Black Shades Enhanced](https://github.com/Bitl/Black-Shades-Enhanced/tree/6a001fc41b4a50f0bfffa984137406797e410f47/) | a changed version of the game with its source code, which reads the files; GPL-3.0 |
| 3D Object Converter (Windows, closed) | reads it, by its list |

## Documentation

No description was found. The source code of the game reads the file: [Models.cpp](https://github.com/Bitl/Black-Shades-Enhanced/blob/6a001fc41b4a50f0bfffa984137406797e410f47/blackshades/Source/Models.cpp), function `Model::load`, and [Serialize.cpp](https://github.com/Bitl/Black-Shades-Enhanced/blob/6a001fc41b4a50f0bfffa984137406797e410f47/blackshades/Source/Serialize.cpp).

- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

- [46 `.solid` files](https://github.com/Bitl/Black-Shades-Enhanced/tree/6a001fc41b4a50f0bfffa984137406797e410f47/Build/Data/Models), such as `Knife.solid`, `Shotgun.solid` and `Chest.solid`

## Original software

- [Black Shades](https://archive.org/details/BlackShadesSetup) for Windows (`BlackShadesSetup.zip`, 1.3 MB)
- [Black Shades](https://archive.org/details/2218-black-shades), another copy, 2007

Neither was opened for this page.

## Related formats

- [Lugaru model (SOLID)](../l/lugaru-solid.md): the later game of the same author, with another layout

## Technical specification

From the source code of the game. Numbers have the high byte first.

| Size | Meaning |
|---|---|
| 2 | number of points |
| 2 | number of triangles |
| 12 for each point | x, y and z, as floating-point numbers of 4 bytes |
| 20 for each triangle | three numbers of points (2 bytes each), 2 bytes that are skipped, and red, green and blue as floating-point numbers of 4 bytes |

## Open questions and notes

The layout was read from the source code; no file was opened.

## Sources

- Date: [Black Shades](https://archive.org/details/BlackShadesSetup)
- [Black Shades Enhanced, Models.cpp](https://github.com/Bitl/Black-Shades-Enhanced/blob/6a001fc41b4a50f0bfffa984137406797e410f47/blackshades/Source/Models.cpp) and [Serialize.cpp](https://github.com/Bitl/Black-Shades-Enhanced/blob/6a001fc41b4a50f0bfffa984137406797e410f47/blackshades/Source/Serialize.cpp)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
