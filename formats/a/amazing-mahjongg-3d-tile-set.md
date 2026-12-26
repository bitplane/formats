---
id: amazing-mahjongg-3d-tile-set
name: "Amazing Mahjongg 3D tile set and skin"
also_known_as: ["MJT", "MJI"]
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["mjt", "mji", "mjl"]
mime_types: []
platforms: ["Windows"]
developers: ["Thinking Thing Software"]
first_released: "<=2002"
date_basis: "sourced limit: the year of the demo at the Internet Archive"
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

# Amazing Mahjongg 3D tile set and skin

Pictures for the Windows game Amazing Mahjongg 3D: the tiles, and the look of the window. Both are ordinary ZIP files with another ending.

## How to recognise it

Both start with `PK 03 04`, like any ZIP file. By TrID's list, these names stand inside:

- **Tile set, `.mjt`** (from 5 files): `TILESET.INI`, `00.JPG`, `01.JPG` and so on
- **Skin, `.mji`** (from 3 files): `DESCRIPTION.XML`, `STATUSBAR.BMP`, `BORDER_LEFT_TOP.BMP`, `BORDER_LEFT.BMPS` and others

The layouts of the tiles on the table, `.mjl`, are XML text with the element `mj:layout`, from 62 files. No file was at hand to check any of this.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Any program that opens ZIP files | takes the pictures out |
| Amazing Mahjongg 3D (Windows, closed) | the game itself |

## Documentation

No description was found.

- TrID's definitions of [the tile set](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mjt-am.trid.xml), [the skin](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mji-am.trid.xml) and [the layout](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mjl-am.trid.xml)

## Samples

None recorded yet.

## Original software

- [Demo of Amazing Mahjongg 3D](https://archive.org/details/swizzle_demu_mj3d) (2002) at the Internet Archive
- [The game's site](https://www.mahjongg4u.com/) (not checked: the site did not answer)

The demo was not opened for this page.

## Related formats

- [Mah Jongg (Nels Anderson) tile set](../m/mah-jongg-nels-anderson-tile-set.md) and [Mah Jongg -V-G-A- tile set](../m/mah-jongg-v-g-a-tile-set.md): tiles of other games

## Technical specification

The pictures are [JPEG](../j/jpeg.md) files in a tile set and [BMP](../b/bmp.md) files in a skin. `TILESET.INI` and `DESCRIPTION.XML` should say which picture goes where. The ending `.bmps` is used for the straight parts of the window's border. What it stands for isn't known.

## Open questions and notes

- The contents of `TILESET.INI` and `DESCRIPTION.XML`

## Sources

- [TrID's definition of the tile set](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mjt-am.trid.xml)
- [TrID's definition of the skin](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mji-am.trid.xml)
- [TrID's definition of the layout](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/m/mjl-am.trid.xml)
- [Demo of Amazing Mahjongg 3D at the Internet Archive](https://archive.org/details/swizzle_demu_mj3d)
