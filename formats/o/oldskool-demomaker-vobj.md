---
id: oldskool-demomaker-vobj
name: "Oldskool Demomaker object"
also_known_as: ["OSDM VOBJ"]
kinds: ["3D model or scene"]
extensions: ["vobj", "obj", "mvobj", "mobj"]
mime_types: []
platforms: ["Windows"]
developers: ["Testaware"]
first_released: "<=2011"
date_basis: "sourced limit: version 4 of the VOBJ tool, May 2011"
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

# Oldskool Demomaker object

3D objects for Oldskool Demomaker, a program that builds demos in the style of the 1980s and 1990s. There are wire and surface objects and objects made of balls.

## How to recognise it

By the endings. The objects made of balls are text with lines that begin with `Data`. They have the ending `.obj`, but are not [Wavefront OBJ](../w/wavefront-obj.md) files.

## Versions and variants

| Ending | Content |
|---|---|
| `.vobj` | object of points, lines and surfaces |
| `.obj` | object of balls |
| `.mvobj`, `.mobj` | collections of them |

The command `PACK` in a file makes the program store a binary form of it.

## What opens it

| Program | What it does |
|---|---|
| Oldskool Demomaker (Windows) | the program itself |
| VOBJ tool by Roy of SAC (Windows) | makes them from PLY, ASE, FBX, NFF, 3DS and LWO files |
| 3D Object Converter (Windows, closed) | reads `.vobj`, by its history |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [3D features of Oldskool Demomaker](https://www.roysac.com/osdm/osdm_feature_notes_3d.html), with the settings and the lines of both kinds
- [OSDM VOBJ tool](https://www.roysac.com/roy-tools/osdm-vobjtool.html)
- [History of 3D Object Converter](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

The page of the [VOBJ tool](https://www.roysac.com/roy-tools/osdm-vobjtool.html) offers a collection of more than 1,800 objects. It was not opened for this page.

## Original software

- [Oldskool Demomaker 2.23.401](https://testaware.wordpress.com/2010/09/26/oldskool-demomaker/), Windows, 26 September 2010, freeware on the author's own page. It was not opened for this page.

## Related formats

None known.

## Technical specification

In an object of balls every line after `Data` has these values:

| Value | Range |
|---|---|
| X, Y, Z | position |
| ball | 0 to 7, one of the eight ball pictures |
| size | 16 to 64 |
| alpha | how far one sees through it |

Other lines set how the object moves, such as `AnimX`, `AnimY`, `AnimZ` and `SinusSize`.

## Open questions and notes

None recorded yet.

## Sources

- [3D features of Oldskool Demomaker](https://www.roysac.com/osdm/osdm_feature_notes_3d.html)
- [OSDM VOBJ tool](https://www.roysac.com/roy-tools/osdm-vobjtool.html)
- [History of 3D Object Converter](http://3dconverter.synology.me/3doc/history-h.html)
