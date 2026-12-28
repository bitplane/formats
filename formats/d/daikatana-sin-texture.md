---
id: daikatana-sin-texture
name: "Daikatana / SiN texture (SWL)"
also_known_as: []
kinds: ["texture"]
extensions: ["swl"]
mime_types: []
platforms: ["Windows"]
developers: ["Ritual Entertainment"]
first_released: "1998"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Daikatana / SiN texture (SWL)

SWL is the wall texture format of SiN, the 1998 shooter by Ritual Entertainment, whose engine comes from Quake II. Each file holds a 256-colour picture with its own palette, smaller copies of it for distant walls, and surface properties for the game.

## How to recognise it

Extension `.swl`. There is no signature. The file starts with a 64-byte texture name, then width and height.

## Versions and variants

| Format | Game | Difference | Source |
|---|---|---|---|
| SWL | SiN | 64-byte names, 4-byte palette entries, 4 sizes | yquake2remaster `files.h` |
| WAL version 3 | Daikatana | a different format: starts with a version byte (3), 32-byte names, 3-byte palette entries, 9 sizes; extension `.wal` | yquake2remaster `files.h` |

## What opens it

| Program | What it does |
|---|---|
| yquake2remaster (Quake II engine, C source) | decodes the picture: largest size and its palette; read only |
| swl2pcx (Clayten Hamacher, 1998, with source) | separate converter: SiN `.swl` to PCX, largest size only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [yquake2remaster `files.h`](https://github.com/yquake2/yquake2remaster/blob/69b0095581fc7760b69f07b7c7ba7fcd421792d1/src/common/header/files.h): structures for SWL and for Daikatana's WAL
- The author of swl2pcx says Ritual described the format in "SinEd Support Help_.doc" inside `sintools.zip`; no copy was opened

## Samples

- [Files for SiN](https://archive.org/details/sin-files): `sin/base/textures/bank/CP_bankmonitor.swl` and `WL_bankdoor.swl` of 16 October 1998 in `Files/Editing Tools/sintools_full.zip` (not opened)

## Original software

- [Files for SiN](https://archive.org/details/sin-files), Ritual Entertainment, 1998: the maker's tools for making levels (`sintools_full.zip`) and demos for Windows, Linux and the Mac
- [SiN, demo](https://archive.org/details/swizzle_demu_Sin), 1998, for Windows
- [SiN, American edition](https://archive.org/details/SiNUSA), 1998, for Windows

None of them was opened for this page.

## Related formats

- [Quake 2 Texture](../q/quake-2-texture.md): the same kind of file for Quake II, with an outside palette
- [Daikatana WAL](../d/daikatana-wal.md): the format of the game Daikatana

## Technical specification

Little-endian. Uncompressed 8-bit pixels. The header, as given in yquake2remaster:

| Field | Size |
|---|---|
| name | 64 bytes |
| width, height | 4 bytes each |
| palette | 256 entries of 4 bytes; the first three are used as red, green, blue |
| palette checksum | 2 bytes, padded to 4 |
| offsets of the 4 sizes | 4 bytes each, at 1,100; from the start of the file |
| name of the next animation frame | 64 bytes |
| flags, contents | 4 bytes each |
| surface properties | value, direct light, animation time, non-lit, angles, style, translucence, friction, restitution, transparency strength, colour |

## Open questions and notes

- The name of this page joins two games, but in the source read here only SiN uses `.swl`. Daikatana's own textures are `.wal` files with a different header. Whether Daikatana also used `.swl` was not confirmed.
- The Valve wiki page on SWL is behind a bot check and was not read.

## Sources

- Date: <https://en.wikipedia.org/wiki/Sin_(video_game)>
- <https://dukeworld.duke4.net/idgames2/utils/graphics_edit/misc/swl2pcx.txt>
- [yquake2remaster: `src/common/header/files.h`](https://github.com/yquake2/yquake2remaster/blob/69b0095581fc7760b69f07b7c7ba7fcd421792d1/src/common/header/files.h) and [`src/common/models/image.c`](https://github.com/yquake2/yquake2remaster/blob/69b0095581fc7760b69f07b7c7ba7fcd421792d1/src/common/models/image.c) (`SWL_Decode`)
- [Pakka: SiN PAK format](https://ajbonner.github.io/pakka/formats/sin-pak-format/) (game, maker, year)
