---
id: jazz-jackrabbit-cutscene
name: "Jazz Jackrabbit cutscene (.0sc)"
also_known_as: ["0SC"]
kinds: ["raster", "animation"]
extensions: ["0sc"]
mime_types: []
platforms: ["DOS"]
developers: ["Epic MegaGames"]
first_released: "<=1994"
date_basis: "sourced limit: the year of the game"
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

# Jazz Jackrabbit cutscene (.0sc)

The films and pages of text between the episodes of Jazz Jackrabbit (1994). A file holds pages, which work like a script, and the palettes, still pictures and animations that the pages show. The fonts and the music are in other files.

## How to recognise it

The file starts with the text `Digital Dimensions` and the byte 1A. The game's fonts (`.0fn`) start with the same 19 bytes; they have two zero bytes at offset 21.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [OpenJazz](https://github.com/AlisterT/openjazz) (a new engine for the game) | plays the films. It skips four kinds of block: RN, RB, RL and MX |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: Jazz Jackrabbit Cutscene Format](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_Cutscene_Format): the file, all parts of a page, and the packing of the frames, which the page calls not fully understood
- [ModdingWiki: Jazz Jackrabbit RLE compression](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_RLE_compression): how palettes and still pictures are packed
- Source: OpenJazz's [`jj1sceneload.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/jj1/scene/jj1sceneload.cpp) and [`jj1scene.h`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/jj1/scene/jj1scene.h), which unpack the frames in full

## Samples

None recorded yet.

## Original software

Jazz Jackrabbit by Epic MegaGames, 1994, for DOS.

## Related formats

- [Jazz Jackrabbit fonts (.0fn)](../j/jazz-jackrabbit-fonts.md): the letters that the pages use
- [Jazz Jackrabbit sprites](../j/jazz-jackrabbit-sprites.md), [Jazz Jackrabbit tiles](../j/jazz-jackrabbit-tiles.md), [Jazz Jackrabbit menu and panel](../j/jazz-jackrabbit-screens.md), [Jazz Jackrabbit planet picture](../j/jazz-jackrabbit-planet.md): other graphics of the game

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 19 | `Digital Dimensions` and 1A |
| 19 | 4 | place of the table of graphics |
| 23 | 2 | number of pages |
| 25 | 4 each | place of each page |

The table of graphics has nearly the same form: a number (2 bytes), then a place (4 bytes) for each palette, still picture or animation. OpenJazz reads one place more than the number says; the ModdingWiki doesn't mention this. Pages count the graphics from 0.

The table doesn't say what a graphic is. An animation starts with `AN`. Of the others, a palette unpacks to 768 bytes and a still picture to more.

**Pages.** A page starts with `P`. After it come its number and the number of its palette (2 bytes each). Then follow parts in any order, each with a letter or sign of its own (1 byte) and its data. This is how OpenJazz reads them:

| Sign | Data |
|---|---|
| `L` | still picture: x, y and number of the graphic (2 bytes each) |
| A6 | animation: loops (4), speed (2), number of the graphic (2). The high byte of the speed is the number of frames in a second |
| A7 | 1 byte: 1 goes to the next page after the animation |
| `X` | font: number (2), length (1), name without its ending |
| `F` | number of the font to use (2) |
| `W` | area for text: left, top, right, bottom (2 each). The ModdingWiki reads margins and a start place here |
| `G` | place of the text: x, y (2 each) |
| `J` | side of the text (1): 0 left, 1 right |
| `A` | number added to the colours of the font (2) |
| DB | shadow of the text: on or off (1), colour (1) |
| `_` | extra height for the lines that follow (2) |
| `@`, `^` | line of text: length (1), letters as numbers in the font. `^` can hold signs for the page number |
| `*` | music: length (1), name |
| `Q` | change of music (1). `-` stops it |
| `?` | how the page appears (1): 0 at once, 1 speckles, 2 circle |
| `]` | seconds that the page stays (2, of which OpenJazz uses the low byte). The ModdingWiki gives 1 byte |
| `#`, `-` | no data: ask for yes or no; stop the music |
| `E`, B1 | 2 bytes; B1 fades the background |
| `K`, D9 | 3 bytes, meaning not known |

OpenJazz ends the page at the next `P`, at `>`, at a sign that it doesn't know, or where the graphics start. The ModdingWiki says that a page ends with `E`, and gives `F` as the sign of a still picture, which is the sign of a font in its own example.

**Palettes and still pictures** are packed blocks: a length (2 bytes), then codes. A code from 1 to 127 copies that many bytes, a code from 128 to 255 repeats the next byte as often as its low 7 bits say, and 0 copies one more byte and ends the block. A palette unpacks to 768 bytes, 256 colours with values from 0 to 63. A still picture unpacks to its width and height (2 bytes each) and a byte for each pixel.

**Animations** start with:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `AN` |
| 2 | 2 | 2 |
| 4 | 2 | number of frames, without the end mark |

An optional list of sounds may follow: `SL`, 2 bytes, a number (1 byte) and that many names, each with its length (1 byte) before it. Then comes `PL`, its size (2 bytes) and 768 bytes of palette, not packed. The ModdingWiki thinks that this palette isn't used; OpenJazz uses it.

After that, each block has a mark of 2 letters, a size (2 bytes) and its data:

| Mark | Meaning |
|---|---|
| `11` | first picture, 320x200, packed like a still picture |
| `1L` | first picture, packed in columns, see below |
| `][` | a frame, packed in columns |
| `FF` | a frame, packed as changes, see below |
| `RC` | a frame. OpenJazz keeps it but doesn't draw it |
| `RR` | play the frames backwards when the end is reached |
| `ST` | play a sound: its number, then 2 bytes about when to play it |
| 0, 0 | no change; the frame before stays |
| `_E` | end |

**Packed in columns.** The `1L` picture starts on a screen filled with 0, a `][` frame on the frame before. The codes run from left to right and on into the next row. A pixel that is written also fills every pixel below it, down to the bottom. So each row only has to give what changes from the row above.

| Code | Meaning |
|---|---|
| 00 to 3F | code + 1 pixels follow, a byte each. The value 255 leaves the column as it is |
| 40 to 7E | code − 3F pixels of the colour in the next byte |
| 7F | the same with a longer count: 2 bytes for the count, then the colour |
| 80 to FE | skip code − 7F pixels |
| FF | skip as many pixels as the next 2 bytes say |

**Packed as changes.** The frame is drawn over the one before, row by row, without filling downwards. The reader starts in the state "skip":

| Low 7 bits of the code | State "skip" | State "draw" |
|---|---|---|
| 7F | skip the number in the next 2 bytes, plus 255 | skip the number in the next 2 bytes |
| other | skip as many pixels as the whole code says, with its top bit: 83 skips 131 pixels | bits 5 and 6 choose: 0 = copy pixels from the data, 1 = copy them from the row above, 2 or 3 = repeat the next byte. The low 5 bits are the number; for 3 it is the low 6 bits |

After a code with its top bit set, the state is "draw". After one without, it changes to the other state. A code of 0 ends the frame.

## Open questions and notes

- What the blocks RN, RB, RL and MX hold isn't known. OpenJazz lists them only as not supported.
- OpenJazz's source marks its reading of the 0, 0 block as a guess: "wait command?".

## Sources

- [ModdingWiki: Jazz Jackrabbit Cutscene Format](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_Cutscene_Format)
- [ModdingWiki: Jazz Jackrabbit RLE compression](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_RLE_compression)
- [`jj1sceneload.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/jj1/scene/jj1sceneload.cpp)
- [`jj1scene.h`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/jj1/scene/jj1scene.h)
