---
id: broken-sword-directors-cut-graphics
name: "Broken Sword: The Director's Cut graphics"
also_known_as: ["BM16", "BACKG", "FACE8", "FG16", "FORE", "SPR4", "SPR8", "SPRA"]
kinds: ["raster", "game graphics, sprite or bitmap font", "animation"]
extensions: ["bm16", "back", "face", "fg16", "fore", "spr4", "spr8", "spra"]
mime_types: []
platforms: ["Windows"]
developers: ["Revolution Software"]
first_released: "<=2010"
date_basis: "sourced limit: the year of the version for Windows"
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

# Broken Sword: The Director's Cut graphics

Eight related picture formats from the file `bs1dc.dat` of the new version of Broken Sword 1. They hold backgrounds, foregrounds, talking faces and sprites. All colours have 16 bits.

## How to recognise it

Each file starts with its name in capitals: `BM16`, `BACKG`, `FACE8 `, `FG16`, `FORE`, `SPR4`, `SPR8` or `SPRA`. The last three are followed by two zeroes.

## Versions and variants

| Name | Holds | Pixels |
|---|---|---|
| `BACKG` | background | 8 bits, up to 255 colours |
| `BM16` | background | 16 bits |
| `FACE8 ` | face, frames of 128 × 192 | 8 bits |
| `FG16` | foreground with clear parts | 16 bits |
| `FORE` | foreground with clear parts | 8 bits |
| `SPR4` | sprite, many frames | 4 bits |
| `SPR8` | sprite, many frames | 8 bits |
| `SPRA` | sprite, many frames | 8 bits, a palette for each frame, and 8 bits of opacity |

## What opens it

| Program | What it does |
|---|---|
| [sword1-dc](https://github.com/vpelletier/sword1-dc) | script that shows all eight |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows all eight |
| [ExtractCLUT](https://github.com/ogarvey/ExtractCLUT) | has code for some of them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [sword1-dc, `dump.py`](https://github.com/vpelletier/sword1-dc/blob/24fddb349ad6295ec2f933702adf9c2af829cca3/dump.py): all eight formats
- [Game Extractor, `Viewer_DAT_HSFS_SPR8_SPR8.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_HSFS_SPR8_SPR8.java): seven of them
- [Game Extractor, `Viewer_DAT_HSFS_BM16_BM16.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_HSFS_BM16_BM16.java): `BM16`
- [ExtractCLUT, `BrokenSword.cs`](https://github.com/ogarvey/ExtractCLUT/blob/d649259b5c6176abfbb59315d0e12a2297b00c87/Games/PC/BrokenSword.cs): a third reader for some

## Samples

None recorded yet.

## Original software

- [Broken Sword: The Shadow of the Templars, Director's Cut](https://archive.org/details/pc-dvd-game-ita-broken-sword-il-segreto-dei-templari-the-director-s-cut-iso.by-hackers-god) (Windows): the Italian DVD. Perhaps a changed copy: it comes from a file-sharing network, and its description says no more; no other copy was found
- [The maker's page](https://revolution.co.uk/games_catalog/broken-sword-1/)

## Related formats

- [Broken Sword sprites and screens](../b/broken-sword-graphics.md): the formats of the first version of the game
- [Broken Sword 2 VIM picture](../b/broken-sword-2-vim.md): the new version of the second game

## Technical specification

Numbers have the low byte first. Rows go from top to bottom.

Colours in palettes are RGB565 with the low byte first. The pixels of `BM16` and `FG16` are RGB565 with the **high** byte first.

**`BACKG`:** width and height of 2 bytes at offsets 5 and 7, the number of colours in one byte at 9, the palette, then one byte per pixel.

**`BM16`:** width and height at 4 and 6, then two bytes per pixel.

**`FACE8 `:** the number of frames in 2 bytes at 6, 256 colours, then the frames of 128 × 192 bytes.

**`FG16`:** width and height at 4 and 6, the row table, then the rows.

**`FORE`:** width and height at 4 and 6, the number of the clear colour in one byte at 8, 256 colours, the row table, then the rows.

The **row table** has 8 bytes for each row: a number of 4 bytes and the place of the row in 4 bytes, counted from the end of the table. If the first number is 0, the whole row is clear. A row is a list of pieces, each with two bytes, a kind and a count of pixels:

- kind 1: this many clear pixels. In `FG16` clear is the value 0.
- kind 2: this many pixels follow, with 1 byte each in `FORE` and 2 in `FG16`.

The row ends when it has as many pixels as the picture is wide.

**`SPR4`, `SPR8`:** the number of frames in 2 bytes at 6, then 16 or 256 colours, then the frame table.

**`SPRA`:** the same, but with 256 colours for each frame before the frame table.

The **frame table** has 12 bytes for each frame: width, height, x and y of 2 bytes each, and the place of the pixels in 4 bytes, counted from the end of the table. An odd width is rounded up to the next even number. The pixels aren't packed. With 4 bits the first pixel is in the low half of the byte. In `SPRA` a second set of bytes with the same size follows the pixels of each frame; it is the opacity.

## Open questions and notes

- ExtractCLUT reads the palette of a face as 250 colours, and counts more frames when the data is longer than the header says.

## Sources

- Date, as a limit: [Wikipedia](https://en.wikipedia.org/wiki/Broken_Sword:_The_Shadow_of_the_Templars), the version for Windows came out in September 2010; [the maker](https://revolution.co.uk/games_catalog/broken-sword-1/) gives 2009 for the first one
- [sword1-dc, `dump.py`](https://github.com/vpelletier/sword1-dc/blob/24fddb349ad6295ec2f933702adf9c2af829cca3/dump.py)
- [Game Extractor, `Viewer_DAT_HSFS_SPR8_SPR8.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_HSFS_SPR8_SPR8.java)
- [Game Extractor, `Viewer_DAT_HSFS_BM16_BM16.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_HSFS_BM16_BM16.java)
- [ExtractCLUT, `BrokenSword.cs`](https://github.com/ogarvey/ExtractCLUT/blob/d649259b5c6176abfbb59315d0e12a2297b00c87/Games/PC/BrokenSword.cs)
