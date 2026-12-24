---
id: captain-comic-tiles
name: "Captain Comic tiles and sprites (TT2, SHP)"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["tt2", "shp", "0", "1", "2"]
mime_types: []
platforms: ["DOS"]
developers: ["Michael Denio"]
first_released: "<=1988"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Captain Comic tiles and sprites (TT2, SHP)

Map tiles and moving figures from the DOS games The Adventures of Captain Comic and Captain Comic II: Fractured Reality. All have 16 colours, stored as four bit planes. Sprites have a fifth plane that says which pixels are clear.

## How to recognise it

There is no signature. In the first game the size helps: a `.tt2` file is a multiple of 128 bytes plus 4, and a `.shp` file is a multiple of 160. The second game uses number endings for many things (`FR` and three digits with `.2` for the sprites of a level), so the name is the only guide.

## Versions and variants

| Game | Holds | Header | Compressed |
|---|---|---|---|
| Captain Comic | map tiles, `.tt2` | 4 bytes | no |
| Captain Comic | sprites, `.shp` | none | no |
| Captain Comic II | map tiles | 6 bytes | yes |
| Captain Comic II | sprites: `FRnnn.2`, `FRDEMO.n`, `FRDATA.1` | 4 or 6 bytes before each picture | no |

The `.shp` files have nothing to do with those of [Westwood's games](../w/westwood-shp.md).

## What opens it

| Program | What it does |
|---|---|
| [libgamegraphics](https://github.com/Malvineous/libgamegraphics) (open source; used by Camoto) | reads and writes the tiles of both games and the sprites of the first |
| [CaptainComic](https://github.com/dwolp/CaptainComic) (open source, Windows, made with the help of AI: its commits name Claude as co-author) | a new version of the first game; reads its tiles and sprites |

The first game itself was shareware that could be played to the end.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Nothing from the author of the games was found.

- ModdingWiki, first game: [tiles](https://moddingwiki.shikadi.net/wiki/Captain_Comic_Tileset_Format) and [sprites](https://moddingwiki.shikadi.net/wiki/Captain_Comic_Sprite_Format)
- ModdingWiki, second game: [tiles](https://moddingwiki.shikadi.net/wiki/Captain_Comic_II_Tileset_Format) and [sprites](https://moddingwiki.shikadi.net/wiki/Captain_Comic_II_Sprite_Format)
- libgamegraphics: [`tls-ccomic.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-ccomic.cpp), [`tls-ccomic2.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-ccomic2.cpp) and [`filter-ccomic2.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/filter-ccomic2.cpp)
- [CaptainComic: `assets.rs`](https://github.com/dwolp/CaptainComic/blob/02a4c7f9135fed6c02c4ddcfda3f0199b1f68156/captain-comic/src/assets.rs) and [`NOTES.md`](https://github.com/dwolp/CaptainComic/blob/02a4c7f9135fed6c02c4ddcfda3f0199b1f68156/NOTES.md), notes from taking the game apart. They agree with the wiki

## Samples

None recorded yet.

## Original software

[RGB Classic Games](https://www.classicdosgames.com/game/Captain_Comic.html) has all five revisions of the first game.

## Related formats

- [Captain Comic image](../c/captain-comic-image.md): the full-screen pictures of the same games

## Technical specification

**Pixels.** Each tile has its planes one after another: blue, green, red, intensity. A plane of a 16x16 tile is 16 rows of 2 bytes, left pixel in the high bit. The four bits together choose one of the 16 standard EGA colours. No file holds a palette.

**Captain Comic, `.tt2`:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | number of the last tile that the player can walk through; all later ones are solid |
| 1 | 2 | 0, meaning not known |
| 3 | 1 | 0; it is 4 in `CASTLE.TT2`, meaning not known |
| 4 | 128 each | 16x16 tiles |

**Captain Comic, `.shp`:** pictures of 16x16, 160 bytes each. The four colour planes come first, then the mask. A set bit in the mask is a clear pixel.

**Captain Comic II, tiles.** Numbers are 2 bytes, low byte first:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | last tile that blocks the player |
| 2 | 2 | last tile that the player can stand on |
| 4 | 2 | last tile under water, or -1 if there are none |
| 6 | | the tiles, packed |

Unpacked, the tiles are the same as in the first game. A byte from 1 to 127 means: copy that many of the bytes that follow. A byte from 128 up means: repeat the next byte 256 minus that value times. The wiki takes 0 as a mark to stop for the moment; libgamegraphics skips it and goes on.

**Captain Comic II, sprites.** Each picture has its own header:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width in pixels |
| 2 | 2 | height |
| 4 | 2 | bytes in one plane; only there if the picture has a mask |

If the number at offset 4 is width x height / 8, the picture has five planes: mask, blue, green, red, intensity. If it isn't, there is no such number, and the four colour planes start at offset 4.

## Open questions and notes

- An older idea of the unknown bytes, still in libgamegraphics' source, is that they are also the numbers of last tiles, as in the second game.

## Sources

- [Wikipedia: Captain Comic](https://en.wikipedia.org/wiki/Captain_Comic) (year)
- [tiles](https://moddingwiki.shikadi.net/wiki/Captain_Comic_Tileset_Format)
- [sprites](https://moddingwiki.shikadi.net/wiki/Captain_Comic_Sprite_Format)
- [tiles](https://moddingwiki.shikadi.net/wiki/Captain_Comic_II_Tileset_Format)
- [sprites](https://moddingwiki.shikadi.net/wiki/Captain_Comic_II_Sprite_Format)
- [`tls-ccomic.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-ccomic.cpp)
- [`tls-ccomic2.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/tls-ccomic2.cpp)
- [`filter-ccomic2.cpp`](https://github.com/Malvineous/libgamegraphics/blob/8f9e0ef96e9a1731798db5651bc8daf76bd33f0c/src/filter-ccomic2.cpp)
- [CaptainComic: `assets.rs`](https://github.com/dwolp/CaptainComic/blob/02a4c7f9135fed6c02c4ddcfda3f0199b1f68156/captain-comic/src/assets.rs)
- [`NOTES.md`](https://github.com/dwolp/CaptainComic/blob/02a4c7f9135fed6c02c4ddcfda3f0199b1f68156/NOTES.md)
