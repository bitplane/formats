---
id: moving-puzzles-mv
name: "MV film (Moving Puzzles)"
also_known_as: ["Moving Puzzles MV"]
kinds: ["animation"]
extensions: ["mv"]
mime_types: []
platforms: ["Windows"]
developers: ["Ravensburger Interactive"]
first_released: "<=1998"
date_basis: "sourced limit: discs of the series of 1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# MV film (Moving Puzzles)

Films for jigsaw puzzles that move. The structure is taken from QuickTime, but every number is turned round, and so are the names: a track head is called `dhrt` instead of `trhd`. The pictures have 256 colours.

## How to recognise it

The name `dhvm` stands at offset 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/mvpuz.rs`: a reader

## Samples

None recorded yet.

## Original software

Discs of the series; in the file lists that were looked at the films lie in larger files such as `MAIN.MVA` and `MEDIA.PAK`, and no `.mv` was seen:

- [Moving Puzzle Wild Life](https://archive.org/details/MPWild), Windows
- [Moving Puzzle Sea World](https://archive.org/details/mpsea-w), Windows
- [Moving Puzzle Action Flights](https://archive.org/details/MPAction), Windows
- [Moving Puzzle Cats](https://archive.org/details/MPCats), Windows
- [Moving Puzzle Fun Sports](https://archive.org/details/MPFun), Windows
- [Moving Puzzle Nature Events](https://archive.org/details/MPNat), Windows
- [Moving Puzzle Jungle World](https://archive.org/details/MPJungle), Windows
- [Moving Puzzle Motor Sports](https://archive.org/details/MPMotor), Windows
- [Moving Puzzle Sport](https://archive.org/details/MOVPUZ), Windows, 1998, Danish
- [Moving Puzzle: Oceanos Vivos](https://archive.org/details/moving-puzzle-oceanos-vivos), Windows, 1998
- [Moving Puzzle: Backstreet Boys](https://archive.org/details/moving-puzzle-backstreet-boys-europe), Windows, Europe

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The file starts with the size of its head (4 bytes, with these 4). The head is a row of parts: size of the part with these 8 bytes (4), name (4), data. The names are read backwards as numbers of 4 bytes:

| Name in the file | Backwards | Data |
|---|---|---|
| `dhvm` | `mvhd` | head of the film, not used by the reader |
| `dhrt` | `trhd` | starts a track; the parts that follow belong to it |
| `sfoc` | `cofs` | unknown (4), number (4), offsets in the file (4 each) |
| `ziss` | `ssiz` | unknown (4), number of sizes (4), a size for all (4), the sizes (4 each). If the number is 0, all frames have the one size |
| `rcsd` | `dscr` | unknown (4), number, 1 (4), packing (4 letters), unknown (4) |
| `pmsc` | `csmp` | unknown (4), number (4), pairs of numbers (8 each) |
| `ruds` | `sdur` | unknown (4), number (4), pairs of numbers (8 each) |
| `yeks` | `skey` | unknown (4), number (4), numbers of the key frames (4 each) |
| `csds` | `sdsc` | unknown |

**`dhrt`,** offsets in the data:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | unknown |
| 4 | 4 | frames in a second |
| 8 | 4 | number of frames |
| 12 | 12 | unknown |
| 24 | 4 | kind: `tdiv` for pictures, `tlap` for the palette |
| 28 | 4 | unknown |
| 32 | 2 | width, only for pictures |
| 34 | 2 | height |

The palette stands at the first offset of its track: 256 colours of 4 bytes, blue, green, red, unused. The frames follow one another without gaps from the first offset of the picture track on. A frame of size 0 repeats the last picture. The stored rows are filled up to a multiple of 4 pixels. The film has no sound.

**Packing with a space and `elr`** (runs). A frame starts with a byte 1 and a byte that is 0 for a whole picture and another number for changes. Then:

| Byte | Whole picture | Changes |
|---|---|---|
| 0x00 | nothing | nothing |
| 0x01–0x7F | this many pixels get the value that follows | the value that follows is **added** to this many pixels |
| 0x80–0xFF | 256 − byte plain pixels follow | 256 − byte values follow, which are added to the pixels |

The sums keep only their low 8 bits.

**Packing `sszl`** (LZSS). In the first byte of a frame the upper half is the number of bits o of a distance, the lower half the number of bits l of a length. Three unknown bytes follow. Then come bits, the highest of a byte first:

| Bits | Meaning |
|---|---|
| 1 and 8 bits | one pixel |
| 0, o bits d and l bits n | n + 2 pixels. If d is 0, they stay as they were. Otherwise they are copied from 2<sup>o</sup> − d pixels back |

## Open questions and notes

- This rests on one reader. No search for a second one was made.
- That the names are those of QuickTime backwards was seen by comparing them; `trhd`, `ssiz` and others differ a little from the real ones.

## Sources

- Date, maker: [Moving Puzzle: Oceanos Vivos at archive.org](https://archive.org/details/moving-puzzle-oceanos-vivos)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
