---
id: nendo-model
name: "Nendo model"
also_known_as: ["NDO"]
kinds: ["3D model or scene"]
extensions: ["ndo"]
mime_types: []
platforms: ["Windows"]
developers: ["Nichimen Graphics"]
first_released: "<=2005"
date_basis: "sourced limit: the year of the shareware version 1.5"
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

# Nendo model

Nendo was a cheap and simple modelling program by Nichimen Graphics, the makers of the big N-World and Mirai systems. The Japanese word means clay. Its models are "winged edge" meshes: the file lists the edges, and each edge knows its two points, its two faces and the edges next to it. The free modeller Wings 3D took its idea from Nendo and can read these files.

## How to recognise it

The file starts with the nine letters `nendo 1.0`, `nendo 1.1` or `nendo 1.2`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Wings 3D | open program; reads versions 1.0 and 1.1 |
| Assimp | open library; reads versions 1.0 to 1.2 |
| Blender | version 2.40 came with a script for versions 1.0 and 1.1 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wings 3D: the reader, an early version](https://github.com/bjorng/wings-history-2001-2006/blob/67837165e18d79ff156ee698311986981a6aec58/src/wings_ff_ndo.erl)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/NDO/NDOLoader.cpp)
- [Blender 2.40: the script](https://github.com/blender/blender/blob/e8f7ff2ffb03bae3ef64163f55e7b9247916d329/release/scripts/nendo_import.py)
- [Wikipedia: N-World](https://en.wikipedia.org/wiki/N-World)

## Samples

None recorded yet.

## Original software

- [Nendo 1.5, shareware](https://archive.org/details/nendo-1-5-setup) (Izware, 2005, Windows). It cannot save
- [Nendo 1.5, full version](https://archive.org/details/nendo-15) (Izware, Windows): a RAR file

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers are big-endian. After the nine letters come two bytes of unknown meaning and one byte with the number of objects. Each object starts with a byte; if it is 0, this place is empty and nothing more follows for it. Otherwise:

| Part | Contents |
|---|---|
| name | length (16 bits, in version 1.2 32 bits), then the letters |
| switches | 4 bytes: visible, can be selected, shaded, colours in use |
| 72 bytes | not known; Blender's script reads them as 18 floats |
| edges | count (16 bits), then the edges |
| faces | count (16 bits), then for each face the number of one of its edges (16 bits) |
| points | count (16 bits), then for each point the number of one of its edges (16 bits) and its position (3 floats) |
| two lists | not known; each has a count (16 bits) and that many 16-bit numbers |
| picture | one byte; if it isn't 0, width and height (16 bits each) and the pixels |

**Edge (24 bytes in version 1.0, 25 in later ones):**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | end point |
| 2 | 2 | start point |
| 4 | 2 | face on the left |
| 6 | 2 | face on the right |
| 8 | 2 | next edge around the left face |
| 10 | 2 | next edge around the right face |
| 12 | 2 | previous edge around the right face |
| 14 | 2 | previous edge around the left face |
| 16 | 1 | hard edge; not in version 1.0 |
| 17 | 4 | a colour, R G B A |
| 21 | 4 | a second colour |

All numbers of points, faces and edges count from 0. The pixels of the picture are packed as runs: a count byte and three bytes for the colour.

## Open questions and notes

The three readers agree on the layout. Wings 3D and Blender's script divide all positions by ten, because the programs use different scales; Blender's script also turns the model, as its z axis points up.

What the 72 bytes and the two lists are for isn't known.

A press text on version 1.1 is on the site of the Animation World Network, but no source with the year of the first version was found.

## Sources

- [Animation World Network: Nendo & LiveArt release SE Workshop](https://www.awn.com/print/news/nendo-liveart-release-se-workshop)
- [Wings 3D: the reader, an early version](https://github.com/bjorng/wings-history-2001-2006/blob/67837165e18d79ff156ee698311986981a6aec58/src/wings_ff_ndo.erl)
- [Assimp: the reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/NDO/NDOLoader.cpp)
- [Blender 2.40: the script](https://github.com/blender/blender/blob/e8f7ff2ffb03bae3ef64163f55e7b9247916d329/release/scripts/nendo_import.py)
- [Wikipedia: N-World](https://en.wikipedia.org/wiki/N-World)
