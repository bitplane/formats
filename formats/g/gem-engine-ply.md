---
id: gem-engine-ply
name: "GEM engine model (PLY)"
also_known_as: ["EPLYBNDS"]
kinds: ["3D model or scene", "game graphics, sprite or bitmap font"]
extensions: ["ply"]
mime_types: []
platforms: ["Windows"]
developers: ["Best Way"]
first_released: "<=2008"
date_basis: "sourced limit: [Men of War](https://en.wikipedia.org/wiki/Men_of_War_%28video_game%29) came out in 2008; the engine is older"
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

# GEM engine model (PLY)

Part of a 3D model in Men of War and other games made with the GEM engine. It isn't the Stanford PLY format.

## How to recognise it

The text `EPLYBNDS` at the start.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ply.py](https://github.com/sbobovyc/GameTools/blob/6ef4bd8146acf6691f87bcc19bed2768b18b4b11/MoW/ply.py) (Python, source on GitHub) | reads the files of Men of War |
| [dexvert](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/poly2glb/eplybnds.py) (Python, open) | turns them into GLB |
| [PLY2FBX](https://1lt-muhammad.itch.io/ply2fbx) (Windows, closed) | turns the files of the GEM2 engine into FBX |

## Documentation

- [eplybnds-spec.txt](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/poly2glb/eplybnds-spec.txt): a description made from 250 files with the help of an AI program

## Samples

- [dexvert samples: eplybndsPoly](https://sembiance.com/fileFormatSamples/poly/eplybndsPoly/)

## Original software

- [Demo of Soldiers: Heroes of World War II](https://archive.org/details/Soldiers_201405) (2004) and [demo of Faces of War](https://archive.org/details/FacesOfWar) (2006), earlier games by Best Way. Whether they hold files of this kind was not checked

## Related formats

None known.

## Technical specification

Numbers are little-endian. After the mark come six floating-point numbers, the box round the model. Then follow named sections:

- `SKIN`, only in some files: the names of the bones
- `MESH`, one or more: which triangles belong to which material
- `VERT`: the points
- `INDX`: the point numbers of the triangles, 16 bits each
- `ADJA` and `MROR`, only in some files

## Open questions and notes

None recorded yet.

## Sources

- [eplybnds-spec.txt](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/poly2glb/eplybnds-spec.txt)
