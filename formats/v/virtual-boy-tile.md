---
id: virtual-boy-tile
name: "Virtual Boy tile"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Virtual Boy"]
developers: []
first_released: "<=1995"
date_basis: "sourced limit: the year the console came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "no known tool"
status: researched
needs: ["date", "developer", "samples", "original software", "software that opens it"]
---

# Virtual Boy tile

The way Nintendo's Virtual Boy keeps small pieces of pictures, called tiles, with 4 shades.

## How to recognise it

No signature. A file is only tiles, 16 bytes each, so its kind has to be known.

## Versions and variants

None recorded.

## What opens it

None known.

## Documentation

- [Console Graphics Document](https://mrclick.zophar.net/TilEd/download/consolegfx.txt), chapter 10
- Beetle VB, [`vip_draw.inc`](https://github.com/libretro/beetle-vb-libretro/blob/3d8052cfee21bf3987545edc684c37f150155d4f/mednafen/vb/vip_draw.inc): an emulator that reads the pixels in the same way

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Neo Geo Pocket Color tile](../n/neo-geo-pocket-tile.md): the same, mirrored

## Technical specification

A tile is 8x8 pixels in 16 bytes, 2 bytes for a row, the top row first. The two bytes are one number with the low byte first. Each pixel has 2 bits of it, and the pixel on the left has the lowest two. So the first byte in the file holds the left half of the row.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Virtual_Boy>
- [Console Graphics Document](https://mrclick.zophar.net/TilEd/download/consolegfx.txt)
- [`vip_draw.inc`](https://github.com/libretro/beetle-vb-libretro/blob/3d8052cfee21bf3987545edc684c37f150155d4f/mednafen/vb/vip_draw.inc)
