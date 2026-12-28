---
id: cartography-shop-map
name: "Cartography Shop map (CSM)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["csm"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "developer", "samples"]
---

# Cartography Shop map (CSM)

A building or level made with Cartography Shop, a program for modelling architecture and working out its light. The file holds the meshes, the lights and other objects, and the finished light maps.

## How to recognise it

There is no text mark. The file starts with a 32-bit number, 4 for version 4.0 and 5 for version 4.1.

## Versions and variants

- 4: version 4.0
- 5: version 4.1; adds groups for showing and hiding

## What opens it

| Program | What it does |
|---|---|
| [Irrlicht](https://github.com/codetiger/IrrNacl/tree/dd0bda2fb1c2ff46813fac5e11190dc87f83add7) (C++, open), here a copy in IrrNacl | loads the meshes, with Saurav Mohapatra's reader |

## Documentation

- [CCSMLoader.cpp](https://github.com/codetiger/IrrNacl/blob/dd0bda2fb1c2ff46813fac5e11190dc87f83add7/CCSMLoader.cpp): the reader
- [ISceneManager.h](https://github.com/supertuxkart/stk-code/blob/edc2278e2a02d5de7706a350239f95182783fce0/lib/irrlicht/include/ISceneManager.h) of Irrlicht: what the program is

## Samples

None recorded yet.

## Original software

- [Cartography Shop 4.1](https://www.flat2d.com/Cartography.html), a copy on the site of Flat2D

## Related formats

- [Benyuan CSM](../b/benyuan-csm.md): another `.csm`
- [Character Studio marker file (CSM)](../c/character-studio-marker.md): another `.csm`

## Technical specification

After the version come, one after the other: groups; the groups for showing and hiding (version 5 only); light maps, each with width, height and one 32-bit colour for each dot; meshes; entities; and the camera with place, pitch and yaw.

A mesh has surfaces. A surface has a texture name, the number of its light map, shift, scale and turn of the texture, then points, triangles and lines. A point has place, normal, colour, place on the texture and place on the light map, each as three floating-point numbers.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [CCSMLoader.cpp](https://github.com/codetiger/IrrNacl/blob/dd0bda2fb1c2ff46813fac5e11190dc87f83add7/CCSMLoader.cpp)
- [ISceneManager.h](https://github.com/supertuxkart/stk-code/blob/edc2278e2a02d5de7706a350239f95182783fce0/lib/irrlicht/include/ISceneManager.h)
