---
id: maelstrom-1992-anm
name: "ANM animation (Maelstrom)"
also_known_as: ["Maelstrom ANM"]
kinds: ["animation"]
extensions: ["anm"]
mime_types: []
platforms: ["DOS"]
developers: ["P.A.S. Systems"]
first_released: "<=1994"
date_basis: "sourced limit: the CD of 1994; the game itself is of 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# ANM animation (Maelstrom)

Animations of the strategy game Maelstrom from 1992. The first frame is a picture packed row by row, the others hold changes column by column.

## How to recognise it

The file starts with the letters `ANIM`. `BPIC` stands at offset 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/maelstrom.rs`: a reader

## Samples

- In the items `maelstrom-1992` and `maelstrom_20160213` below: `AN01SC01.ANM` (30,578 bytes), `AN01SC02.ANM` (253,472 bytes), `AN03SC01.ANM` (54,622 bytes) and more

## Original software

- [Maelstrom](https://archive.org/details/maelstrom_20160213), DOS, 1992
- [Maelstrom](https://archive.org/details/maelstrom-1992), DOS, the CD of 1994
- [Maelstrom](https://archive.org/details/maelstrom-cdrom), DOS, image of the CD, 1994
- [Maelstrom 1.1](https://archive.org/details/greyfalken-redump-maelstrom-the-ultimate-galactic-strategy-game-usa), DOS, USA, published by Merit Studios

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The names of the parts look like those of an IFF file, but the byte order is another one.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `ANIM` |
| 4 | 4 | a size, usually a bit less than that of the file |

From 8 on come the parts: name (4 letters), size of the data (4 bytes), data. The first is `BPIC`, all others are `DFRM`.

**`BPIC`:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | unknown |
| 1 | 1 | packing: 0 plain, 1 packed |
| 2 | 2 | height, up to 200 |
| 4 | 2 | width, up to 320 |
| 6 | 1 | bits of a pixel, 8 |
| 7 | 1 | number of colours n. 0 means that there is no palette |
| 8 | 8 | unknown |
| 16 | 3n | colours, red, green, blue up to 63 |

Then the pixels. Packed rows follow one another, each packed by itself until its width is reached:

| Byte | Meaning |
|---|---|
| 0x00–0x7F | byte + 1 plain pixels follow |
| 0x80 | nothing |
| 0x81–0xFF | 257 − byte pixels get the colour that follows |

**`DFRM`** without data repeats the picture. Otherwise it has, for each **column** from left to right, the number of steps (1 byte) and the steps, from the top down:

| Byte | Meaning |
|---|---|
| 0x00 | a number n and a colour: n pixels get this colour |
| 0x01–0x7F | this many pixels stay as they were |
| 0x80–0xFF | 256 − byte plain pixels follow |

The rest of a column stays as it was. The tool shows 10 frames in a second.

## Open questions and notes

- The tool's list says that the strategy game from 1992 is meant. There are other games with this name.
- This rests on one reader. No search for a second one was made.

## Sources

- Date, maker: [Maelstrom at archive.org](https://archive.org/details/maelstrom-cdrom)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
