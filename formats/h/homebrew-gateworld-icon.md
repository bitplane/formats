---
id: homebrew-gateworld-icon
name: "HomeBrew / Gateworld icon"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["hic"]
mime_types: []
platforms: ["DOS"]
developers: ["HomeBrew Software"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["homeBrewIcon"]
opened_by: "nothing found"
status: researched
needs: ["samples", "reverse engineering"]
---

# HomeBrew / Gateworld icon

The small pictures from which the DOS game GateWorld builds its levels. The game is by HomeBrew Software.

## How to recognise it

Extension `.hic`. Files begin with `HomeBrew Icon File` and the byte `1A` (TrID, from 3 files).

## Versions and variants

| Version number | Where |
|---|---|
| `0122` | the first version of the game: one file for each world |
| `0124` | G.O.R.G., the CD version: one file for each level |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: HomeBrew Icon File Format](https://moddingwiki.shikadi.net/wiki/HomeBrew_Icon_File_Format): the layout, partly known
- [ModdingWiki: Gateworld](https://moddingwiki.shikadi.net/wiki/Gateworld): the game's files

## Samples

None recorded yet.

## Original software

- [GateWorld: The Home Planet](https://archive.org/details/gateworld-the-home-planet) (1993), DOS game, archive.org; only reads the format

## Related formats

- [HomeBrew / Gateworld palette](../h/homebrew-gateworld-palette.md): the colours
- [HomeBrew / Gateworld picture](../h/homebrew-gateworld-picture.md)
- [HomeBrew / Gateworld sprite](../h/homebrew-gateworld-sprite.md)

## Technical specification

From ModdingWiki. Tiles have 16×16 pixels, one byte each. Colour 255 is transparent. The low byte comes first.

| Offset | Size | What it is |
|---|---|---|
| 0 | 20 | `HomeBrew Icon File` and `1A 1A` |
| 32 | 2 | version number |
| 36 | 2 | number of tiles, N |
| 40 | 2 | size of the list of frames |
| 46 | 2 | number of tiles with a stored picture; 0 in the first version, where all are stored |
| 64 | N | for each tile, whether its picture is stored |
| 64 + N | N | not known |

Lists follow that are only partly understood. The pixels begin at the file size − 288 × the number of stored tiles − 1008, with 256 bytes for each stored tile. How G.O.R.G. builds the tiles that are not stored is not fully known.

## Open questions and notes

The colours are in other files, `.hpa`, which begin with `HomeBrew Palette File` (TrID).
TrID knows a further kind, [HomeBrew Tile](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/h/hti-hb.trid.xml), with the ending `.hti`. It begins with `HomeBrew Tile file` and the byte `1A` in 3 files.

## Sources

- [dexvert: `src/format/image/homeBrewIcon.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/homeBrewIcon.js)
- Date: [archive.org: GateWorld](https://archive.org/details/gateworld-the-home-planet)
- [ModdingWiki: Gateworld](https://moddingwiki.shikadi.net/wiki/Gateworld)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (HomeBrew Icon)
- <https://moddingwiki.shikadi.net/wiki/HomeBrew_Icon_File_Format>
