---
id: radio-iosuite
name: "Radiosity file of IOSuite (RADIO)"
also_known_as: ["Radiosity File Format"]
kinds: ["3D model or scene"]
extensions: ["radio"]
mime_types: []
platforms: ["Blender"]
developers: ["Anthony D'Agostino"]
first_released: "<=2002"
date_basis: "sourced limit: [script](https://github.com/blender/blender/blob/ae1160bd4d1f2300ac81a891fc2a1883f7f42375/release/scripts/radiosity_import.py) dated 11 April 2002"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Radiosity file of IOSuite (RADIO)

Meshes with a colour at each corner of each face. Anthony D'Agostino made the format for himself, to learn how such meshes are stored. Blender came with his import and export scripts, part of his IOSuite.

## How to recognise it

No mark. The file begins with the length of the object's name (2 bytes, low byte first) and the name.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Blender 2.42 (open source) | [import](https://github.com/blender/blender/blob/ae1160bd4d1f2300ac81a891fc2a1883f7f42375/release/scripts/radiosity_import.py) and [export](https://github.com/blender/blender/blob/ae1160bd4d1f2300ac81a891fc2a1883f7f42375/release/scripts/radiosity_export.py) scripts |
| [3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) (closed) | lists it as "Radiosity" |

## Documentation

- [`radiosity_import.py`](https://github.com/blender/blender/blob/ae1160bd4d1f2300ac81a891fc2a1883f7f42375/release/scripts/radiosity_import.py) and [`radiosity_export.py`](https://github.com/blender/blender/blob/ae1160bd4d1f2300ac81a891fc2a1883f7f42375/release/scripts/radiosity_export.py): the author's own scripts

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [RadiosGL model (MDL, RGL)](../r/radiosgl-model.md): another format of radiosity scenes

## Technical specification

The low byte comes first.

| Size | Meaning |
|---|---|
| 2 | length of the name |
| that length | name |
| 4 | number of points |
| 12 for each | x, y, z, floating point |
| 4 | number of faces |

Then for each face:

| Size | Meaning |
|---|---|
| 1 | number of corners |
| 2 for each corner | number of the point |
| 16 | four colours: red, green, blue, alpha; a triangle has a fourth one that isn't used |

## Open questions and notes

- The scripts speak of examples in `IO-Examples.zip` on the author's site, www.redrival.com/scorpius. No copy was found.

## Sources

- [`radiosity_import.py`](https://github.com/blender/blender/blob/ae1160bd4d1f2300ac81a891fc2a1883f7f42375/release/scripts/radiosity_import.py)
- [`radiosity_export.py`](https://github.com/blender/blender/blob/ae1160bd4d1f2300ac81a891fc2a1883f7f42375/release/scripts/radiosity_export.py)
