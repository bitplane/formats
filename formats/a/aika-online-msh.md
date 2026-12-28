---
id: aika-online-msh
name: "Aika Online model (MSH, BON)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["msh", "bon"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2008"
date_basis: "sourced limit: files of the game shown in a forum on 16 December 2008"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["samples", "documentation", "original software", "date"]
---

# Aika Online model (MSH, BON)

The characters of the online game Aika: `.msh` holds the shapes and the bone weights, `.bon` in the same folder says which bone hangs on which.

## How to recognise it

By the ending. No signature was found.

## Versions and variants

| Ending | 3D Object Converter | What it takes | First named there |
|---|---|---|---|
| `.msh` with `.bon` | loads | shapes, materials, texture coordinates, bones, bone weights | 4.60, March 2011 |

## What opens it

| Program | What it does |
|---|---|
| a script for 3ds Max in the forum thread below | imports `.msh` with bones and weights |
| 3D Object Converter (Windows, closed) | reads it, by its list |

## Documentation

The script is the only description that was found.

- [Aika Online](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Aika%20Online_5440.md), forum thread, 2010, with the script
- [aika online](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/aika%20online_3253.md), forum thread, 2008 and 2009: names the folders and endings of the game
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html) and [its history](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org were searched for the name on 28 December 2026. The web archive has [the site of the game at gPotato](http://web.archive.org/web/20130207233621/http://aika.gpotato.com/) from 2013, but its pages could not be opened that day.

## Related formats

- [Aika Online texture (JIT)](../a/aika-online-jit.md): the textures of the game

## Technical specification

By the script a `.msh` begins with nine numbers of 4 bytes, among them the size of a point, the number of bones, of points and of faces. A matrix of 64 bytes for each bone follows. A `.bon` is a plain list of pairs of 4-byte numbers. The script has not been tried here.

## Open questions and notes

The objects of the game are in `.ms3`, by the same forum.

The name was searched for by itself on archive.org, the code on GitHub and the web on 28 December 2026; what was found is linked above.

## Sources

- [Aika Online](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/Aika%20Online_5440.md)
- [aika online](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/aika%20online_3253.md)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
- [its history](http://3dconverter.synology.me/3doc/history-h.html)
