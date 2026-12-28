---
id: deled-map
name: "DeleD map (DMF)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["dmf", "dxs", "dpf"]
mime_types: []
platforms: ["Windows"]
developers: ["Delgine"]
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
needs: ["date", "samples"]
---

# DeleD map (DMF)

A 3D scene or level made with DeleD, a modeller and level editor for games. The `.dmf` file is text, the scene file `.dxs` is XML.

## How to recognise it

A `.dmf` file starts with `DeleD Map File;`. A `.dxs` file starts with `<scene version="` ([TrID list](https://mark0.net/soft-trid-deflist-d.html), 12 files).

## Versions and variants

- `.dmf`: the text file; the reader opened here handles version 0.91 and later
- `.dxs`: the XML scene
- `.dpf`: named as a prefab, a stored part, in lists only

## What opens it

| Program | What it does |
|---|---|
| [Irrlicht](https://github.com/codetiger/IrrNacl/tree/dd0bda2fb1c2ff46813fac5e11190dc87f83add7) (C++, open), here a copy in IrrNacl | loads shapes, textures and light maps from `.dmf`, with Salvatore Russo's reader |
| [DeleD Community Edition](https://sourceforge.net/projects/deled/) (Windows, open, GPL 2) | the program itself; which of the files it opens was not checked |

## Documentation

- [dmfsupport.h](https://github.com/codetiger/IrrNacl/blob/dd0bda2fb1c2ff46813fac5e11190dc87f83add7/dmfsupport.h): the reader of the text file
- [Pascal Game Development forum](https://www.pascalgamedevelopment.com/archive/index.php/t-1599.html): the program exports DMF, X and B3D

## Samples

None recorded yet.

## Original software

- [DeleD Community Edition](https://sourceforge.net/projects/deled/) at SourceForge

## Related formats

None known.

## Technical specification

Lines of a `.dmf`, with `;` between values:

1. `DeleD Map File;`
2. the version, after a space
3. name of the scene, colour of the surrounding light, shadow
4. number of materials, then one line for each with its layers and textures
5. number of objects, then for each its name, its points and its faces
6. the lights; a name that starts with `dynamic_` marks a moving light

## Open questions and notes

- An object whose name starts with `water_` is a water surface to this reader.

## Sources

- Date: no source
- [dmfsupport.h](https://github.com/codetiger/IrrNacl/blob/dd0bda2fb1c2ff46813fac5e11190dc87f83add7/dmfsupport.h)
- [Pascal Game Development forum](https://www.pascalgamedevelopment.com/archive/index.php/t-1599.html)
