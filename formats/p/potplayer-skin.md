---
id: potplayer-skin
name: "PotPlayer Skin"
also_known_as: ["dsf"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["dsf"]
mime_types: []
platforms: ["Windows"]
developers: ["Kakao"]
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
needs: ["date", "samples", "specification"]
---

# PotPlayer Skin

A skin for the video player PotPlayer. It is a ZIP archive with several XML files and the picture sheets they cut the buttons from.

## How to recognise it

A ZIP archive with files such as `VideoSkin.xml` and `AudioSkin.xml` at the top level.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PotPlayer | uses them. Its own skin is `Default.dsf` in the folder `Skins` |
| [noorjahan-potplayer](https://github.com/chiefhamim/noorjahan-potplayer/blob/9c74c57a31fe3298f29b6cf1249b7e647d40fa89/build.py) (Python) | builds a skin from its parts |
| Any ZIP program | unpacks them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- No description by the maker is among the sources. The layout is taken from [a changed copy of the player's own skin](https://github.com/nkmathew/improved-potplayer-skin/blob/9103d08eb9d1da6c1b69a8f717f7649e36efd5b4/README.md).

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

| File | What it is |
|---|---|
| `VideoSkin.xml`, `AudioSkin.xml`, `DvdSkin.xml`, `AudioMini.xml`, `ChildSkin.xml` | layouts for the kinds of window |
| `Common.txt` and other text files | parts that several layouts share |
| `Main.png`, `Control.png`, `PlayList.png`, `Slider.png`, `ScrollBar.bmp` and others | picture sheets |

- The root element is `Skin`, with a `Version` of 1.0 and a `MinorVersion`.
- A line `#include<Common.txt>` puts another file in its place. Lines `#if<…>`, `#else` and `#endif` choose between two parts, for example for touch screens.
- `ImageLeft`, `ImageTop`, `ImageWidth` and `ImageHeight` name the part of a sheet that an element shows.
- The colour red 255, green 0, blue 255 is transparent in the BMP pictures. The PNG pictures have their own transparency.

## Open questions and notes

- The names above are those of one skin. The player may accept others.
- Still to find: full list of elements

## Sources

- Date: no source
- [improved-potplayer-skin, README](https://github.com/nkmathew/improved-potplayer-skin/blob/9103d08eb9d1da6c1b69a8f717f7649e36efd5b4/README.md)
- [improved-potplayer-skin, AudioMini.xml](https://github.com/nkmathew/improved-potplayer-skin/blob/9103d08eb9d1da6c1b69a8f717f7649e36efd5b4/AudioMini.xml)
- [improved-potplayer-skin, Common.txt](https://github.com/nkmathew/improved-potplayer-skin/blob/9103d08eb9d1da6c1b69a8f717f7649e36efd5b4/Common.txt)
- [noorjahan-potplayer, build.py](https://github.com/chiefhamim/noorjahan-potplayer/blob/9c74c57a31fe3298f29b6cf1249b7e647d40fa89/build.py)
