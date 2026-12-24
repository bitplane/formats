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

The table of graphics has the same form: a number (2 bytes), then a place (4 bytes) for each palette, still picture or animation.

**Pages.** A page starts with `P` and ends with `E`. After the `P` come its number and the number of its palette (2 bytes each). Then follow parts, each with a letter or sign of its own: `F` + position + number for a still picture, A6 for an animation with its loop and speed, `W` for a block of text, `@` for a line of text, `X` for the name of a font, `*` for the music, `]` for the seconds that the page stays, and others. The ModdingWiki has the full list. The high byte of an animation's speed is the number of frames in a second.

**Palettes and still pictures** are packed blocks: a length (2 bytes), then codes. A code from 1 to 127 copies that many bytes, a code from 128 to 255 repeats the next byte as often as its low 7 bits say, and 0 copies one more byte and ends the block. A palette unpacks to 768 bytes, 256 colours with values from 0 to 63. A still picture unpacks to its width and height (2 bytes each) and a byte for each pixel.

**Animations** start with:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `AN` |
| 2 | 2 | 2 |
| 4 | 2 | number of frames, without the end mark |

An optional list of sounds may follow: `SL`, 2 bytes, a number (1 byte) and that many names. Then comes `PL`, its size (2 bytes) and 768 bytes of palette, not packed. The ModdingWiki thinks that this palette isn't used; OpenJazz uses it.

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

**Packed in columns.** A pixel that is written also fills every pixel below it, down to the bottom. So each row only has to give what changes from the row above.

| Code | Meaning |
|---|---|
| 00 to 3F | code + 1 pixels follow, a byte each. The value 255 leaves the column as it is |
| 40 to 7E | code − 3F pixels of the colour in the next byte |
| 7F | the same with a longer count: 2 bytes for the count, then the colour |
| 80 to FE | skip code − 7F pixels |
| FF | skip as many pixels as the next 2 bytes say |

**Packed as changes.** The reader starts in the state "skip". The low 7 bits of a code say what to do, and the state decides how to read it:

| Low 7 bits | State "skip" | State "draw" |
|---|---|---|
| 7F | skip the number in the next 2 bytes, plus 255 | skip the number in the next 2 bytes |
| other | skip that many pixels | bits 5 and 6 choose: 0 = copy pixels from the data, 1 = copy them from the row above, 2 or 3 = repeat the next byte. The low 5 bits are the number; for 3 it is the low 6 bits |

After a code with its top bit set, the state is "draw". After one without, it changes to the other state. A code of 0 ends the frame.

## Open questions and notes

- What the blocks RN, RB, RL and MX hold isn't known. OpenJazz lists them only as not supported.
- OpenJazz's source marks its reading of the 0, 0 block as a guess: "wait command?".

## Sources

- [ModdingWiki: Jazz Jackrabbit Cutscene Format](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_Cutscene_Format)
- [ModdingWiki: Jazz Jackrabbit RLE compression](https://moddingwiki.shikadi.net/wiki/Jazz_Jackrabbit_RLE_compression)
- [`jj1sceneload.cpp`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/jj1/scene/jj1sceneload.cpp)
- [`jj1scene.h`](https://github.com/AlisterT/openjazz/blob/a1626f4edd4a7af72c54103021790c56d8ecfced/src/jj1/scene/jj1scene.h)
