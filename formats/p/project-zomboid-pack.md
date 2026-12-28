---
id: project-zomboid-pack
name: "Project Zomboid texture pack"
also_known_as: ["PZPK"]
kinds: ["texture", "document, catalogue or container"]
extensions: ["pack"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["The Indie Stone"]
first_released: "<=2013"
date_basis: "sourced limit: the year of the game's first release"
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

# Project Zomboid texture pack

The pictures of the game Project Zomboid: tiles, clothes, windows and so on. A pack has large PNG pictures, called pages, each with many small ones on it, and a list of their names and places.

## How to recognise it

Newer files start with `PZPK` and `01 00 00 00`. Older ones have no signature; they start with the number of pages. The bytes `EF BE AD DE` stand after each picture in them.

## Versions and variants

The older form has no signature and marks the end of each PNG with four bytes. The newer one gives its length.

## What opens it

| Program | What it does |
|---|---|
| [TileZed](https://github.com/timbaker/tiled) | the game's map editor, a changed version of Tiled; reads and writes both forms |
| [Pack File Manager](https://github.com/cdaragorn/ProjectZomboidPackManager) | takes out and changes the pictures of the older form |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`texturepackfile.cpp`](https://github.com/timbaker/tiled/blob/95c9804be90e004c441e382185420c18dfe23b80/src/tiled/texturepackfile.cpp), TileZed: both forms
- [`packfilepagemetadata.cpp`](https://github.com/cdaragorn/ProjectZomboidPackManager/blob/3bae08ab2860a0678519a3b2f35c289d379c8783/packfilepagemetadata.cpp) and [`packentrymetadata.cpp`](https://github.com/cdaragorn/ProjectZomboidPackManager/blob/3bae08ab2860a0678519a3b2f35c289d379c8783/packentrymetadata.cpp), Pack File Manager
- [PZ Pack File Manager](https://theindiestone.com/forums/index.php/topic/12394-pz-pack-file-manager/), The Indie Stone's forum
- [TrID's list](https://mark0.net/soft-trid-deflist-p.html)

## Samples

- [Project Zomboid 38.30](https://archive.org/details/project-zomboid-v-38.30_202512): the folder `media/texturepacks/` has `ApComUI.pack`, `Characters.pack` and others

## Original software

- [Project Zomboid 38.30](https://archive.org/details/project-zomboid-v-38.30_202512)
- [Project Zomboid 41.78.16](https://archive.org/details/projectzomboid_202603)
- [Project Zomboid 42.22.2](https://archive.org/details/project-zomboid-linux-gog) (Linux)

## Related formats

- [PNG](../p/png.md)

## Technical specification

From the two readers. All numbers are 32 bits, little-endian. A text is its length and then its letters.

The newer form starts with `PZPK`, the version 1 and the number of pages. The older one starts with the number of pages. Then for each page:

| Contents |
|---|
| name of the page (text) |
| number of small pictures |
| 1 if the page has a mask for clicks, else 0 |
| for each small picture: name (text), x, y, width, height on the page, then x and y of this part in the original picture and the original's width and height |
| only in the newer form: length of the PNG |
| the PNG file |
| only in the older form: `EF BE AD DE` |

The empty edges of each picture are cut off before it goes on a page. The last four numbers are there to put it back in its place.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia](https://en.wikipedia.org/wiki/Project_Zomboid)
- [`texturepackfile.cpp`](https://github.com/timbaker/tiled/blob/95c9804be90e004c441e382185420c18dfe23b80/src/tiled/texturepackfile.cpp)
- [`packfilepagemetadata.cpp`](https://github.com/cdaragorn/ProjectZomboidPackManager/blob/3bae08ab2860a0678519a3b2f35c289d379c8783/packfilepagemetadata.cpp)
- [`packentrymetadata.cpp`](https://github.com/cdaragorn/ProjectZomboidPackManager/blob/3bae08ab2860a0678519a3b2f35c289d379c8783/packentrymetadata.cpp)
- [PZ Pack File Manager](https://theindiestone.com/forums/index.php/topic/12394-pz-pack-file-manager/)
- [TrID's list](https://mark0.net/soft-trid-deflist-p.html)
