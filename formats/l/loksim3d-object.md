---
id: loksim3d-object
name: "Loksim3D object (L3DOBJ)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["l3dobj", "l3dgrp"]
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
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples"]
---

# Loksim3D object (L3DOBJ)

An object of the railway simulator Loksim3D. The `.l3dgrp` file puts several objects together.

## How to recognise it

The file is XML with the outermost element `OBJECT`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenBVE](https://openbve-project.net/documentation_hugo/en/objects/other/loksim.html) (C#, open) | loads the objects |

## Documentation

- [Loksim3D objects](https://openbve-project.net/documentation_hugo/en/objects/other/loksim.html) in the documentation of OpenBVE
- [ObjectParser.cs](https://github.com/leezer3/OpenBVE/blob/9455637f2692028d27f6015ac4ed7d453dd80547/source/Plugins/Object.LokSim/ObjectParser.cs): the reader

## Samples

None recorded yet.

## Original software

- [Loksim3D 2.11](https://www.loksim3d.de/de/addons/loksim3d-211-setup-vollversion) for Windows, full setup on the makers' site

## Related formats

None known.

## Technical specification

| Part | Meaning |
|---|---|
| `Props` | texture, how it is transparent (`TransparentTyp` 0 to 5), back sides (`Drawrueckseiten`), turning (`AutoRotate`) |
| `Point` | a point, with its place `Vekt` and its `Normal` |
| `Flaeche` | a face |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Loksim3D objects](https://openbve-project.net/documentation_hugo/en/objects/other/loksim.html)
- [ObjectParser.cs](https://github.com/leezer3/OpenBVE/blob/9455637f2692028d27f6015ac4ed7d453dd80547/source/Plugins/Object.LokSim/ObjectParser.cs)
