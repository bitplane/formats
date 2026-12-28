---
id: gunship-3d
name: "Gunship! 3D object"
also_known_as: ["MicroProse 3DB", "3DZ", "3DN"]
kinds: ["3D model or scene"]
extensions: ["3db", "3dz", "3dn"]
mime_types: []
platforms: ["Windows"]
developers: ["MicroProse"]
first_released: "<=1998"
date_basis: "sourced limit: the demo of European Air War, 1998, a game that uses files of this kind"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["samples", "date", "reverse engineering"]
---

# Gunship! 3D object

3D objects of the helicopter game Gunship! by MicroProse. European Air War uses files of the same kind.

## How to recognise it

By the endings, and by the folder `data\3DZ` of the game. No signature was found.

## Versions and variants

| Ending | Used by |
|---|---|
| `.3dz` | the drawing in software |
| `.3db` | Direct3D |
| `.3dn` | processors with 3DNow! |

## What opens it

| Program | What it does |
|---|---|
| see3dzpcx | shows which pictures a `.3dz` file uses; came with the game |
| 3dzread | turns `.3dz` into `.3db` and `.3dn` |
| pca3dz | another small tool for `.3dz` |
| 3D Object Converter (Windows, closed) | reads `.3db`, by its history |

This comes from a page for people who change the game. No files have been opened to test it.

## Documentation

No description of the bytes was found.

- [Gunship! modification workshop](https://quantumhammer.com/simwarrior/gunship/modwork.html)
- [History of 3D Object Converter](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

- [Gunship!, demo](https://archive.org/details/GunshipDemo), Windows, 1999. It was not opened for this page.
- [European Air War, demo](https://archive.org/details/EuropeanAirWar_1020), Windows, 1998. It was not opened for this page.

## Related formats

- [PCX](../p/pcx.md): the pictures on the objects

## Technical specification

Nothing is known about the bytes. The game comes with several hundred of these files. Names such as `T80_H.3dz` and `T80_T.3dz` stand for the hull and the turret of one tank, and a `W` at the end stands for the wreck.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [European Air War, demo](https://archive.org/details/EuropeanAirWar_1020), 1998
- [Gunship! modification workshop](https://quantumhammer.com/simwarrior/gunship/modwork.html)
- [History of 3D Object Converter](http://3dconverter.synology.me/3doc/history-h.html)
