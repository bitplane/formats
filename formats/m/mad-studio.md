---
id: mad-studio
name: "Mad Studio"
also_known_as: []
kinds: ["raster"]
extensions: ["gr0", "gr1", "gr2", "gr3", "an2", "an4", "an5", "tl4", "spr", "mpl", "msl"]
mime_types: []
platforms: ["Atari 8-bit", "Windows"]
developers: []
first_released: "2016"
date_basis: "sourced"
registry_ids:
  just_solve: "Mad Studio"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["madStudio"]
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# Mad Studio

Several small file types from Mad Studio, a Windows program from 2016 for making screens and shapes for 8-bit Atari computers. Some are screens built from characters, some are bitmaps and some are hardware sprites.

## How to recognise it

There is no signature. Each kind is told by its extension and size.

| Extension | What it is | Size in bytes |
|---|---|---|
| `.gr0` | text screen, 40×24 characters | 960; RECOIL also takes 1024 |
| `.gr1` | large text, 20×24 | 485 with colours; RECOIL also takes 480 |
| `.gr2` | larger text, 20×12 | 245 with colours; RECOIL also takes 240 |
| `.gr3` | bitmap of big blocks | 244 |
| `.an2` | text screen of any size up to 40×24 | 2 + columns × rows |
| `.an4` | coloured text screen of up to 40×24 | 7 + columns × rows |
| `.an5` | coloured text screen of up to 40×12 | 7 + columns × rows |
| `.tl4` | tile of up to 4×5 characters | 2 + columns × rows × 9 |
| `.spr` | player (sprite) in one colour | 42, or 2 + height |
| `.mpl` | up to four players together | 9 or 14 + height × 4 |
| `.msl` | missile (small sprite) | 36, or 2 + height |

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes all the kinds above |
| dexvert | knows them by extension only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Mad Studio file formats](https://raw.githubusercontent.com/Gury8/Mad-Studio/master/docs/mad-studio-file-formats.pdf), a PDF from the author's own repository: size and layout of every kind
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18683): a reader

## Samples

- [dexvert samples: madStudio](https://sembiance.com/fileFormatSamples/image/madStudio/)

## Original software

- [Mad Studio thread on AtariAge](https://atariage.com/forums/topic/258728-mad-studio/): linked by the ArchiveTeam wiki. The site refuses automatic visits, so the thread was not read for this page.

## Related formats

None recorded yet.

## Technical specification

From the author's document, checked against RECOIL's source. All numbers are single bytes. "Colour 4" is the background, as in the computer's own numbering.

**Screens**

| Extension | Order of the parts |
|---|---|
| `.gr0` | 960 characters |
| `.an2` | columns − 1, rows − 1, characters |
| `.gr1`, `.gr2` | 480 or 240 characters, then colours 4, 0, 1, 2, 3 |
| `.an4`, `.an5` | columns − 1, rows − 1, colours 4, 0, 1, 2, 3, characters |
| `.gr3` | 240 bytes of pixels, 10 to a row, two bits each, then colours 4, 0, 1, 2 |

A `.gr3` picture has 40×24 pixels. RECOIL also reads `.an4` and `.an5` files without the first seven bytes, as a full screen of 40 columns.

**Tile, `.tl4`:** width and height in characters, from 1×1 to 4×5. Then each character has eight bytes of shape, two bits per pixel, and one byte: if it isn't 0, the value 3 has another colour.

**Sprites**

| Extension | Order of the parts |
|---|---|
| `.spr` | height, colour, 40 bytes of shape |
| `.msl` | height, colour, 34 bytes of shape |
| `.mpl` | height, four positions, four colours, four sizes, a flag for a third colour, then the shapes of players 0 to 3 |

A row of a player is one byte, or 8 pixels. A row of a missile is also one byte, but only the two lowest bits count. Heights go up to 40, and to 34 for a missile. Whether rows are drawn once or twice isn't stored.

The shapes in an `.mpl` file have as many bytes as the height says and follow one another without a gap in RECOIL. An older kind of the file has no sizes and no flag, so its shapes begin at offset 9 and not at 14. RECOIL doesn't use the sizes and the flag.

## Open questions and notes

- For the shapes of players 1 to 3 the author's document gives offsets that leave gaps of one byte and more, but its largest size, 174 bytes, has room for none. RECOIL reads them without gaps.
- The document gives `.spr` files a fixed size of 42 bytes and `.msl` files one of 36. RECOIL takes only files of 2 bytes plus the height.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Mad_Studio>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Mad_Studio), CC0
- [recoil: `recoil.fu`, from line 18683](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18683)
- [dexvert: `src/format/image/madStudio.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/madStudio.js)
- [RECOIL: `formats.xml`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/formats.xml)
- [Mad Studio file formats](https://raw.githubusercontent.com/Gury8/Mad-Studio/master/docs/mad-studio-file-formats.pdf)
