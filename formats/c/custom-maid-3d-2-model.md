---
id: custom-maid-3d-2-model
name: "Custom Maid 3D 2 model"
also_known_as: ["CM3D2 MODEL"]
kinds: ["3D model or scene"]
extensions: ["model"]
mime_types: []
platforms: ["Windows"]
developers: ["KISS"]
first_released: "<=2015"
date_basis: "sourced limit: the maker's page for the game, saved in the web archive in July 2015"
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

# Custom Maid 3D 2 model

3D models with bones and materials of the Japanese game Custom Maid 3D 2.

## How to recognise it

The file starts with the text `CM3D2_MESH`, with its length in front of it, so the text begins at offset 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Blender-CM3D2-Converter (open source) | plug-in for Blender that reads and writes it |
| 3D Object Converter (Windows, closed) | reads it, by its history |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Reader of Blender-CM3D2-Converter](https://raw.githubusercontent.com/CM3D2user/Blender-CM3D2-Converter/add1bc104633837cb7a0574ca30b73992de1dc6f/CM3D2%20Converter/model_import.py)
- [History of 3D Object Converter](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

- [Custom Maid 3D 2 at the maker's site](http://www.kisskiss.tv/cm3d2/), KISS, for Windows, for sale

It was not opened for this page. The site also has the updates. In December 2026 archive.org was searched for the game, without a result.

## Related formats

None known.

## Technical specification

All numbers are little-endian. Texts carry their length in front.

| Part | Content |
|---|---|
| start | `CM3D2_MESH`, version (32 bits), two names, name of the base bone |
| bones | number (32 bits); then for each a name and a byte, the parents, and position (3 floats) and rotation (4 floats). Later versions can add a scale |
| counts | vertices, meshes, bones in use |
| matrices | one of 4 by 4 floats for each bone in use |
| vertices | position, normal and texture coordinates as floats |
| weights | 4 bone numbers of 16 bits and 4 floats for each vertex |
| faces | lists of 16-bit vertex numbers, one per mesh |
| rest | materials, and shapes to blend between |

## Open questions and notes

None recorded yet.

## Sources

- [Reader of Blender-CM3D2-Converter](https://raw.githubusercontent.com/CM3D2user/Blender-CM3D2-Converter/add1bc104633837cb7a0574ca30b73992de1dc6f/CM3D2%20Converter/model_import.py)
- [History of 3D Object Converter](http://3dconverter.synology.me/3doc/history-h.html)
- Date: [page of the game](https://web.archive.org/web/20150714003236/http://www.kisskiss.tv/cm3d2/), saved on 14 July 2015
- [Wikipedia: KISS (brand)](https://en.wikipedia.org/wiki/KISS_%28brand%29), the maker of the series
