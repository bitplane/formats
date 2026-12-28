---
id: z-blk-tiles
name: "Z tiles (BLK)"
also_known_as: ["BLK", "Z Tileset"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["blk"]
mime_types: []
platforms: ["DOS"]
developers: ["The Bitmap Brothers"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# Z tiles (BLK)

The ground tiles of Z, a strategy game by The Bitmap Brothers from 1996. A file has 512 tiles for one kind of land, with 256 colours.

## How to recognise it

No signature. A file is 131,072 bytes long. Five are known: `ARCTIC.BLK`, `CITY.BLK`, `DESERT.BLK`, `VOLCAN.BLK` and `JUNGLE.BLK`.

## Versions and variants

None recorded.

## What opens it

ModdingWiki names a version of the game for the browser that draws the tiles, but its source can't be opened by the public.

## Documentation

- [ModdingWiki: Z Tileset Format](https://moddingwiki.shikadi.net/wiki/Z_Tileset_Format), by VorticonCmdr, who worked it out

## Samples

None recorded yet.

## Original software

Z, for DOS and later for Windows, the Macintosh, the PlayStation and the Saturn.
- [Z, for DOS](https://archive.org/details/z-eu-1996-dos) (1996)

It was not opened for this page.

## Related formats

None known.

## Technical specification

There is no header. The file is 512 tiles of 16 × 16 pixels, one after the other. Each pixel is a byte, and a tile goes row by row, so a tile has 256 bytes. The byte is the number of a colour in the palette file with the same name.

## Open questions and notes

- In the game the files are inside a packed archive. The size is that of the unpacked file.
- One search found no description by anyone else.

## Sources

- Date: [Wikipedia: Z](https://en.wikipedia.org/wiki/Z_%28video_game%29)
- [ModdingWiki: Z Tileset Format](https://moddingwiki.shikadi.net/wiki/Z_Tileset_Format)
