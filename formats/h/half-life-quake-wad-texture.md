---
id: half-life-quake-wad-texture
name: "Half-Life / Quake WAD texture (MIP)"
also_known_as: []
kinds: ["texture"]
extensions: ["mip", "wad"]
mime_types: []
platforms: []
developers: ["id Software", "Valve"]
first_released: "1996"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["halfLifeMIP"]
opened_by: "open tool"
status: researched
needs: []
---

# Half-Life / Quake WAD texture (MIP)

The wall and floor pictures of the games Quake and Half-Life. Each is kept in four sizes, so that the game can use a small one for things that are far away. The pictures sit together in a `.wad` file.

## How to recognise it

A `.wad` file begins with `WAD2` (Quake) or `WAD3` (Half-Life). A picture alone (`.mip`) has no signature.

## Versions and variants

| Version | Game | Difference | Source |
|---|---|---|---|
| WAD2 | Quake | | TWHL |
| WAD3 | Half-Life | each picture has its own 256 colours | TWHL, Game Extractor |

## What opens it

| Program | What it does |
|---|---|
| Game Extractor (Java) | decodes the picture: the WAD3 kind |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TWHL: WAD3 specification](https://twhl.info/wiki/page/Specification:_WAD3)

## Samples

- [dexvert samples: halfLifeMIP](https://sembiance.com/fileFormatSamples/image/halfLifeMIP/)

## Original software

- Quake and Half-Life, games for DOS and Windows

## Related formats

- [Quake 2 Texture](../q/quake-2-texture.md): the next game

## Technical specification

From the TWHL description and Game Extractor: a name of 16 bytes, width and height (4 bytes each), and four offsets, one for each size. The pixels follow, with one byte each. In WAD3 a 2-byte number and the colours come after the smallest picture.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Quake_(video_game)>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 466
- [TWHL: WAD3 specification](https://twhl.info/wiki/page/Specification:_WAD3)
- [Game Extractor](https://github.com/wattostudios/GameExtractor), `WAD_WAD3_MIP`
