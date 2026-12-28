---
id: conquer-online-c3
name: "Conquer Online C3 model"
also_known_as: ["C3"]
kinds: ["3D model or scene", "animation"]
extensions: ["c3"]
mime_types: []
platforms: ["Windows"]
developers: ["TQ Digital"]
first_released: "<=2011"
date_basis: "sourced limit: version 4.60 of 3D Object Converter, March 2011"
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

# Conquer Online C3 model

3D models and movements of the online game Conquer Online.

## How to recognise it

The file starts with the text `MAXFILE C3 00001`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| c3-blender-addon (open source) | plug-in for Blender |
| 3D Object Converter (Windows, closed) | reads it, by its history |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [c3-blender-addon](https://github.com/abdouthematrix/c3-blender-addon/tree/cff0e23d92ecacebbc4e60544b0558033ebf7c9b)
- [C3](https://conquer.wiki/C3) in a wiki on the game
- [History of 3D Object Converter](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

- [Conquer Online, version 6868](https://archive.org/details/conquer-online-v6868), the installer. It was not opened for this page.
- [Arabic Conquer Online, version 1690](https://archive.org/details/arabic-conquer-online-v1690), the installer. It was not opened for this page.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): the textures of these models are DDS or TGA files

## Technical specification

After the header the file is made of chunks with names of 4 letters:

| Chunk | Content |
|---|---|
| `PHY`, `PHY3`, `PHY4` | geometry. The first kind has room for 4 shapes to blend between |
| `MOTI` | movement of the bones |

Key frames come in three kinds, `KKEY`, `ZKEY` and `XKEY`.

## Open questions and notes

None recorded yet.

## Sources

- [c3-blender-addon](https://github.com/abdouthematrix/c3-blender-addon/tree/cff0e23d92ecacebbc4e60544b0558033ebf7c9b)
- [C3](https://conquer.wiki/C3)
- [History of 3D Object Converter](http://3dconverter.synology.me/3doc/history-h.html)
