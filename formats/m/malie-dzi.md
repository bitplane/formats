---
id: malie-dzi
name: "Malie DZI picture list"
also_known_as: []
kinds: ["raster", "document, catalogue or container"]
extensions: ["dzi"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2019"
date_basis: "sourced limit: the release of a game for which GARbro names the engine, 27 February 2019"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# Malie DZI picture list

A text file of the Malie engine that puts pictures together from tiles of 256 × 256 pixels. The tiles are ordinary PNG or WebP files.

## How to recognise it

The first line is `DZI` and ends with 0D 0A (hex).

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the first picture of the list |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | puts all pictures of the list together |
| [chinesize, `merge_dzi.py`](https://github.com/regomne/chinesize/blob/0c7be6eed8e1a0c5ab7b25024fc5e21125967c7f/Malie/merge_dzi/merge_dzi.py) | makes PNG files with the help of ImageMagick |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageDZI.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Malie/ImageDZI.cs)
- [arc_unpacker, `dzi_image_archive_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/malie/dzi_image_archive_decoder.cc)
- [chinesize, `merge_dzi.py`](https://github.com/regomne/chinesize/blob/0c7be6eed8e1a0c5ab7b25024fc5e21125967c7f/Malie/merge_dzi/merge_dzi.py)

## Samples

None recorded yet.

## Original software

Games of the maker light, for which GARbro names the engine:

- [Dies irae ~Amantes amentes~](https://store.steampowered.com/app/644540), Windows, at Steam
- [Dies irae ~Interview with Kaziklu Bey~](https://store.steampowered.com/app/1011990), Windows, at Steam, 2019
- [Dies irae ~Interview with Kaziklu Bey~](https://archive.org/details/dies-irae-interview-with-kaziklu-bey), Windows, with the archive `data.dat` (1,718,971,392 bytes)
- [Dies irae ~Amantes amentes~](https://archive.org/details/dies-irae-amantes-amentes_202607), PSP, 2012

None of them was opened for this page.

## Related formats

- [Malie GF bitmap](../m/malie-gf-bitmap.md): another picture format of the engine

## Technical specification

The file is text with lines that end in 0D 0A (hex):

1. `DZI`
2. width and height with a comma between them
3. the number of pictures

Then for every picture:

1. the number of tiles across and down, with a comma between them
2. one line for each row of tiles, with the names of the tiles from left to right and commas between them. An empty name means that there is nothing in this place.

The names have no ending. The tiles are in the folder `tex` next to the file. arc_unpacker looks for `webp` first and for `png` after it; the chinesize script only knows `png`. Each tile is placed 256 pixels to the right of the one before, each row of tiles 256 pixels further down. The last ones may be smaller.

## Open questions and notes

- **Several pictures:** every picture in the list has the same width and height, as these stand only once.
- **The other DZI:** Microsoft's Deep Zoom uses the same ending for an XML file; [OpenSeadragon](https://openseadragon.github.io/examples/tilesource-dzi/) shows one. It isn't related.

## Sources

- Date: [Dies irae ~Interview with Kaziklu Bey~ at Steam](https://store.steampowered.com/app/1011990)
- [GARbro, `ImageDZI.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Malie/ImageDZI.cs)
- [arc_unpacker, `dzi_image_archive_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/malie/dzi_image_archive_decoder.cc)
- [chinesize, `merge_dzi.py`](https://github.com/regomne/chinesize/blob/0c7be6eed8e1a0c5ab7b25024fc5e21125967c7f/Malie/merge_dzi/merge_dzi.py)
