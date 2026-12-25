---
id: charpad
name: "CharPad"
also_known_as: ["CTM"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["ctm"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Subchrist Software"]
first_released: "<=2015"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: "CharPad"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["charPad"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# CharPad

Characters, tiles and maps for Commodore 64 games, made with CharPad, an editor for Windows. A map is built from tiles, and a tile from characters of 8 × 8 pixels.

## How to recognise it

The file starts with the letters `CTM`. The next byte is the version, a number from 1 to 9. The extension is `.ctm`. A file that begins with `CTT` and 9 holds tiles in the same layout, by the source of Oscar64.

## Versions and variants

| Version | Program | What changed | Source |
|---|---|---|---|
| 1 | CharPad 1.0 | at most 256 characters; tiles are always 4 × 4 | [manual](https://github.com/martinpiper/C64Public/blob/fd8ec59ae9d3307a163dd80a96a67a0657095bae/ExternalTools/CharPad%20Free%20Edition%202.7.2/Help/File%20Format%20-%20CTM%20%28V1%29.htm) |
| 2 | CharPad 1.7 | up to 65,536 characters; square tiles of 1 to 5 characters; a byte for the material of each character | [manual](https://github.com/martinpiper/C64Public/blob/fd8ec59ae9d3307a163dd80a96a67a0657095bae/ExternalTools/CharPad%20Free%20Edition%202.7.2/Help/File%20Format%20-%20CTM%20%28V2%29.htm) |
| 3 | CharPad 1.8 before revision 3 | the material moves to the cells of the tiles; the list of tiles may be missing | [manual](https://github.com/martinpiper/C64Public/blob/fd8ec59ae9d3307a163dd80a96a67a0657095bae/ExternalTools/CharPad%20Free%20Edition%202.7.2/Help/File%20Format%20-%20CTM%20%28V3%29.htm) |
| 4 | CharPad 1.8 revision 3 | header of 24 bytes; width and height of a tile are separate; colour and material for characters and for cells | [manual](https://github.com/martinpiper/C64Public/blob/fd8ec59ae9d3307a163dd80a96a67a0657095bae/ExternalTools/CharPad%20Free%20Edition%202.7.2/Help/File%20Format%20-%20CTM%20%28V4%29.htm) |
| 5 | CharPad 2.0 to 2.3 | up to 65,536 tiles; 2 bytes for each place of the map; works without tiles too | [manual](https://github.com/martinpiper/C64Public/blob/fd8ec59ae9d3307a163dd80a96a67a0657095bae/ExternalTools/CharPad%20Free%20Edition%202.7.2/Help/File%20Format%20-%20CTM%20%28V5%29.htm) |
| 6 | CharPad 2.6 | short header, then blocks with a mark in front; tags and names for tiles | [manual](https://github.com/martinpiper/C64Public/blob/fd8ec59ae9d3307a163dd80a96a67a0657095bae/ExternalTools/CharPad%20Free%20Edition%202.7.2/Help/File%20Format%20-%20CTM%20%28V6%29.htm) |
| 7 | CharPad 2.7 | a fifth colour, and the screen mode with four backgrounds | [manual](https://github.com/martinpiper/C64Public/blob/fd8ec59ae9d3307a163dd80a96a67a0657095bae/ExternalTools/CharPad%20Free%20Edition%202.7.2/Help/File%20Format%20-%20CTM%20%28V7%29.htm) |
| 8, 9 | later versions | seven colours; materials and colours of the characters in separate blocks | [Oscar64](https://github.com/drmortalwombat/oscar64/blob/767a77260391f95292ef5177f6835602edf841fb/oscar64/Preprocessor.cpp) |

## What opens it

| Program | What it does |
|---|---|
| view64 | decodes the picture |
| RECOIL | decodes the picture: version 5 files only; shows the whole map |
| Oscar64 | a C compiler for the Commodore 64: takes characters, tiles and maps from files of versions 8 and 9 into a program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CharPad 2.7 manual: version 1](https://github.com/martinpiper/C64Public/blob/fd8ec59ae9d3307a163dd80a96a67a0657095bae/ExternalTools/CharPad%20Free%20Edition%202.7.2/Help/File%20Format%20-%20CTM%20%28V1%29.htm), [version 2](https://github.com/martinpiper/C64Public/blob/fd8ec59ae9d3307a163dd80a96a67a0657095bae/ExternalTools/CharPad%20Free%20Edition%202.7.2/Help/File%20Format%20-%20CTM%20%28V2%29.htm), [version 3](https://github.com/martinpiper/C64Public/blob/fd8ec59ae9d3307a163dd80a96a67a0657095bae/ExternalTools/CharPad%20Free%20Edition%202.7.2/Help/File%20Format%20-%20CTM%20%28V3%29.htm), [version 4](https://github.com/martinpiper/C64Public/blob/fd8ec59ae9d3307a163dd80a96a67a0657095bae/ExternalTools/CharPad%20Free%20Edition%202.7.2/Help/File%20Format%20-%20CTM%20%28V4%29.htm), [version 5](https://github.com/martinpiper/C64Public/blob/fd8ec59ae9d3307a163dd80a96a67a0657095bae/ExternalTools/CharPad%20Free%20Edition%202.7.2/Help/File%20Format%20-%20CTM%20%28V5%29.htm), [version 6](https://github.com/martinpiper/C64Public/blob/fd8ec59ae9d3307a163dd80a96a67a0657095bae/ExternalTools/CharPad%20Free%20Edition%202.7.2/Help/File%20Format%20-%20CTM%20%28V6%29.htm) and [version 7](https://github.com/martinpiper/C64Public/blob/fd8ec59ae9d3307a163dd80a96a67a0657095bae/ExternalTools/CharPad%20Free%20Edition%202.7.2/Help/File%20Format%20-%20CTM%20%28V7%29.htm): the maker's own description of every field, with the limits of the program. The copy is in a public collection of C64 source code.
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeCtm`
- [Oscar64: `Preprocessor.cpp`](https://github.com/drmortalwombat/oscar64/blob/767a77260391f95292ef5177f6835602edf841fb/oscar64/Preprocessor.cpp): `ReadCharPad` reads versions 8 and 9

### More links

- [CharPad](https://subchristsoftware.itch.io/charpad-c64-free) (the site refuses automated readers; not checked)

## Samples

- [dexvert samples: charPad](https://sembiance.com/fileFormatSamples/image/charPad/)

## Original software

- CharPad C64: free, for Windows; see the link above

## Related formats

- [C64 bitmap font](../c/c64-bitmap-font.md): the characters alone

## Technical specification

Numbers of 2 bytes have the low byte first. Counts marked "less 1" need 1 added. The rows of a character go from top to bottom, one byte each, the highest bit on the left. Tiles and maps go row by row from the top left corner.

### Headers of versions 1 to 5

All start with `CTM`, the version at 3, and four colours at 4: background, the two shared colours of characters with 2-bit pixels, and the colour used when one is given for the whole map. Byte 8 tells how colours are given: 0 one for all, 1 one per tile, 2 one per cell of a tile (versions 1 to 4) or per character (version 5).

| Field | Version 1 | Version 2 | Version 3 | Version 4 | Version 5 |
|---|---|---|---|---|---|
| pixels have 2 bits | 9 | 9 | 9 | 9 | 9, bit 2 |
| characters, less 1 | 14, 1 byte | 14, 2 bytes | 14, 2 bytes | 10, 2 bytes | 10, 2 bytes |
| tiles, less 1 | 15, 1 byte | 16, 1 byte | 16, 1 byte | 12, 1 byte | 12, 2 bytes |
| width and height of a tile | always 4 × 4 | 17, one number for both | 17, one number for both | 13 and 14 | 14 and 15 |
| width and height of the map, 2 bytes each | 10 and 12 | 10 and 12 | 10 and 12 | 15 and 17 | 16 and 18 |
| tiles are not listed | | | 18 | 19 | 9, bit 1 |
| tiles are used | always | always | always | always | 9, bit 0 |
| size of the header | 20 | 20 | 20 | 24 | 20 |

If the tiles are not listed, tile 0 has the first characters in order, tile 1 the next ones, and so on. In version 5 without tiles, the map holds numbers of characters, and the fields for tiles don't count.

### Data of versions 1 to 5

The parts follow the header in this order. *n* is the number of characters, *t* the number of tiles and *c* the number of cells in a tile.

| Part | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| characters | 8*n* | 9*n*: every ninth byte is the material | 8*n* | 8*n* | 8*n* |
| attributes of the characters | | | | *n* | *n* |
| tiles: a character for each cell | 16*t*, 1 byte each | 2*ct* | 2*ct*, if listed | 2*ct*, if listed | 2*ct*, if listed |
| attributes of the cells | 16*t*, only the colour and only if byte 8 is 2 | see below | *ct* | *ct* | |
| colours of the tiles, if byte 8 is 1 | *t* | *t* | *t* | *t* | *t* |
| map | 1 byte for each place | 1 byte | 1 byte | 1 byte | 2 bytes |

In version 2 the colours of the tiles come before those of the cells. The latter are *ct* bytes, and are there only if byte 8 is 2. An attribute has the colour in the low 4 bits and the material, a number that games can use as they like, in the high 4.

With pixels of 2 bits, 0 is the background, 1 and 2 are the shared colours, and 3 is the colour of the character, of which RECOIL uses the low 3 bits. With 1 bit, 1 is the colour of the character.

### Versions 6 to 9

The header is short. After it come blocks, each with a mark of 2 bytes in front: `DA`, then `B0` for the first block, `B1` for the second and so on. The mark counts the blocks and doesn't tell the kind; the order does.

| Field | 6 | 7 | 8 | 9 |
|---|---|---|---|---|
| screen mode | 9, bit 0: pixels have 2 bits | 10: 0 one colour, 1 pixels of 2 bits, 2 four backgrounds | 4 | 4 |
| how colours are given | 8 | 9 | 5 | 5 |
| tiles are used | 9, bit 1 | 11, bit 0 | 6, bit 0 | 6, bit 0 |
| colours, 1 byte each | 4 at 4 | 5 at 4: four backgrounds, of which the second and third are also the shared colours, then the characters | 7 at 7 | 7 at 12 |
| first block | 10 | 12 | 14 | 19 |

Version 9 has 5 more bytes at 7: width and height of a grid (2 bytes each) and a byte for its settings. The `CTT` files of version 9 have only 6 colours, so their first block is at 18.

| Block | Content |
|---|---|
| characters | number less 1 (2 bytes), then 8 bytes each |
| attributes | 1 byte per character. Versions 6 and 7: colour and material as above, the colour only if byte 8 or 9 is 2. Versions 8 and 9: the material alone |
| colours of the characters | only versions 8 and 9, and only if colours are given per character: 1 byte each, but 2 in screen mode 3 and 3 in screen mode 4 |
| tiles, if used | number less 1 (2 bytes), width and height (1 byte each), then 2 bytes for each cell |
| colours of the tiles | only if colours are given per tile: 1 byte each; versions 8 and 9 again have 2 in screen mode 3 and 3 in screen mode 4 |
| tags of the tiles, if used | 1 byte each |
| names of the tiles, if used | ASCII, up to 32 letters each, ended by a 0 byte |
| map | width and height (2 bytes each), then 2 bytes for each place |

## Open questions and notes

- The parts on versions 8 and 9 come from the source of Oscar64 alone. It doesn't say what screen modes 3 and 4 are, nor the order of the seven colours.
- The maker's older text file on version 4 heads its table "20 bytes", but says 24 in the text and in the table itself.
- By the manual, CharPad 1.7 used only the numbers 0 to 3 as materials.

## Sources

- Date (a limit): the [list of changes](https://github.com/martinpiper/C64Public/blob/fd8ec59ae9d3307a163dd80a96a67a0657095bae/ExternalTools/CharPad%202.0%20310715/Changes.txt) of CharPad 2, which wrote version 5, names public releases on 10 and 17 July 2015. Versions 1 to 4 are older, but their dates weren't found. The first survey named <https://csdb.dk/release/?id=26959>, a site that refuses automated readers
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CharPad), CC0
- [dexvert: `src/format/image/charPad.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/charPad.js)
- [recoil: `recoil.fu` line 11739](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11739)
- [CharPad: older text file on version 4](https://github.com/martinpiper/C64Public/blob/fd8ec59ae9d3307a163dd80a96a67a0657095bae/ExternalTools/CharPad/Docs/CharPad%20-%20CTM%20%28V4%29%20Format.txt)
- [CharPad](https://subchristsoftware.itch.io/charpad-c64-free)
- CharPad 2.7 manual, pages on versions 1 to 7: [version 1](https://github.com/martinpiper/C64Public/blob/fd8ec59ae9d3307a163dd80a96a67a0657095bae/ExternalTools/CharPad%20Free%20Edition%202.7.2/Help/File%20Format%20-%20CTM%20%28V1%29.htm)
- [Oscar64: `Preprocessor.cpp`](https://github.com/drmortalwombat/oscar64/blob/767a77260391f95292ef5177f6835602edf841fb/oscar64/Preprocessor.cpp)
- [version 2](https://github.com/martinpiper/C64Public/blob/fd8ec59ae9d3307a163dd80a96a67a0657095bae/ExternalTools/CharPad%20Free%20Edition%202.7.2/Help/File%20Format%20-%20CTM%20%28V2%29.htm)
- [version 3](https://github.com/martinpiper/C64Public/blob/fd8ec59ae9d3307a163dd80a96a67a0657095bae/ExternalTools/CharPad%20Free%20Edition%202.7.2/Help/File%20Format%20-%20CTM%20%28V3%29.htm)
- [version 4](https://github.com/martinpiper/C64Public/blob/fd8ec59ae9d3307a163dd80a96a67a0657095bae/ExternalTools/CharPad%20Free%20Edition%202.7.2/Help/File%20Format%20-%20CTM%20%28V4%29.htm)
- [version 5](https://github.com/martinpiper/C64Public/blob/fd8ec59ae9d3307a163dd80a96a67a0657095bae/ExternalTools/CharPad%20Free%20Edition%202.7.2/Help/File%20Format%20-%20CTM%20%28V5%29.htm)
- [version 6](https://github.com/martinpiper/C64Public/blob/fd8ec59ae9d3307a163dd80a96a67a0657095bae/ExternalTools/CharPad%20Free%20Edition%202.7.2/Help/File%20Format%20-%20CTM%20%28V6%29.htm)
- [version 7](https://github.com/martinpiper/C64Public/blob/fd8ec59ae9d3307a163dd80a96a67a0657095bae/ExternalTools/CharPad%20Free%20Edition%202.7.2/Help/File%20Format%20-%20CTM%20%28V7%29.htm)
