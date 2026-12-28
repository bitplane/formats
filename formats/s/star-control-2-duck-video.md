---
id: star-control-2-duck-video
name: "Duck video of Star Control II (3DO)"
also_known_as: ["DukVid", "Duck TrueMotion"]
kinds: ["video"]
extensions: ["duk", "hdr", "frm", "tbl"]
mime_types: []
platforms: ["3DO"]
developers: ["The Duck Corporation", "Toys for Bob"]
first_released: "<=1994"
date_basis: "sourced limit: the year of the 3DO version of the game"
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

# Duck video of Star Control II (3DO)

The films in the 3DO version of Star Control II. They use an early form of Duck's TrueMotion, which stores each pixel as the difference from the pixel above. A film has four files with the same name.

## How to recognise it

The four files belong together: `.hdr`, `.frm`, `.tbl` and `.duk`. The `.hdr` starts with the number 1 or 3 in 4 bytes, high byte first.

## Versions and variants

Two ways to pack a frame, 1 and 3. They are described below. The later TrueMotion 1 in AVI files packs its pixels in a similar way but has another header.

## What opens it

| Program | What it does |
|---|---|
| The Ur-Quan Masters, the free version of the game, with its [film reader](https://github.com/intgr/uqm-wasm/blob/daadbb540a8c46f09dcdb0080b4212fb33e6cb94/sc2/src/libs/video/dukvid.c) | plays the films |
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The Ur-Quan Masters: dukvid.c](https://github.com/intgr/uqm-wasm/blob/daadbb540a8c46f09dcdb0080b4212fb33e6cb94/sc2/src/libs/video/dukvid.c) (pictures)
- [The Ur-Quan Masters: dukaud.c](https://github.com/intgr/uqm-wasm/blob/daadbb540a8c46f09dcdb0080b4212fb33e6cb94/sc2/src/libs/sound/decoders/dukaud.c) (sound)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/duck_uqm.rs`

## Samples

None recorded yet.

## Original software

- [Star Control II](https://archive.org/details/panasonic_3do_interactive_multiplayer), 3DO, versions for the USA, Europe and Japan, in a big collection
- [The Ur-Quan Masters](https://sc2.sourceforge.net/downloads.php), the free version of the game. Its downloads have the music and voices of the 3DO version, not the films

## Related formats

None known.

## Technical specification

Numbers have the high byte first.

**`.hdr`:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | version, 1 or 3 |
| 4 | 4 | place on the screen, from the left |
| 8 | 4 | place on the screen, from the top |
| 12 | 2 | width in blocks |
| 14 | 2 | height in blocks |
| 16 | 16 | 8 steps for the brightness, 2 bytes each, with sign |
| 32 | 16 | 8 steps for the colour, 2 bytes each, with sign |

**`.frm`:** one offset of 4 bytes for each frame, into the `.duk`. The number of frames is the size of the file divided by 4.

**`.tbl`:** 256 lists of 16 bytes. The first byte of a list says how many of the bytes after it are used, always an even number. They go in pairs, and each byte is a number from 0 to 7 that picks one of the 8 steps.

**`.duk`:** for each frame the size of the sound (4), the size of the picture (4), then the sound and the picture. There are 14.622 frames in a second.

**Picture.** 16 bytes come first. The first one is the way of packing, 1 or 3. At 12 stands a height and at 14 a width of 2 bytes, both low byte first; the rest of them is unknown. The data from offset 16 on is made of bytes that each pick a list from the `.tbl`. A list gives one pair after the other. When it has no more pairs, the next byte picks the next list, also in the middle of a block or at the end of a row.

Pixels are unpacked two at a time as a number of 32 bits. The upper 16 bits are one pixel, the lower 16 bits the other, each with 5 bits red, 5 bits green and 5 bits blue, red highest. All sums wrap around at 32 bits. A pair (p, q) means:

- as colour: c = steps[p] × 1024 + steps[q], and the value is c × 65536 + c
- as brightness: a = half of steps[p] and b = half of steps[q], both rounded down; the value is a × 0x421 × 65536 + b × 0x421. 0x421 is 1 for red, green and blue
- as correction, only with packing 1: bit 31 is the lowest bit of steps[p], bit 15 the lowest bit of steps[q]

*Packing 1.* A block has 4 numbers across and 2 down. For each row of blocks two sums and two corrections start at 0. The first line of a block uses the first sum and correction, the second line the second ones. For each block:

1. Take a pair as colour and add it to the first sum.
2. For each of the 4 numbers of the first line, take a pair. Add its brightness to the first sum. Combine its correction with the first correction by exclusive or. The new number is (the number above + first sum) exclusive or first correction.
3. Do the same for the 4 numbers of the second line with the second sum and the second correction.

*Packing 3.* Only one line at a time and no correction. The sum starts at 0 for each line. Before every fourth number, beginning with the first, a pair is taken as colour and added to the sum. Then a pair is taken as brightness and added. The new number is the number above + the sum. There are two lines for each row of blocks.

Above the first line everything is 0. No frame needs the one before.

**From numbers to pixels.** In The Ur-Quan Masters the two pixels of a number stand one above the other, the upper 16 bits on top. So a block is 4 × 4 pixels, and the picture is 4 × width in blocks wide and 4 × height in blocks high. NihAV Game Tool puts the two pixels side by side and repeats each line four times, which gives a picture twice as wide and twice as high.

**Sound:** the bytes F7 7F, number of bytes of samples (2), an unknown number (2), the first step number for the left side (2) and the right side (2), then the samples: 4 bits each, IMA ADPCM, left side in the upper half of a byte. 22,050 Hz, stereo.

## Open questions and notes

- The two readers disagree about how the two pixels of a number lie. The free version of the game is built on the makers' own source and shows its own films this way, so its reading is taken here as the right one. NihAV Game Tool also checks the picture's own numbers: its width has to be 4 × the width in blocks, which fits The Ur-Quan Masters, and its height at least 8 × the height in blocks, which doesn't.

## Sources

- Date: <https://en.wikipedia.org/wiki/Star_Control_II>
- [The Ur-Quan Masters: dukvid.c](https://github.com/intgr/uqm-wasm/blob/daadbb540a8c46f09dcdb0080b4212fb33e6cb94/sc2/src/libs/video/dukvid.c)
- [The Ur-Quan Masters: dukaud.c](https://github.com/intgr/uqm-wasm/blob/daadbb540a8c46f09dcdb0080b4212fb33e6cb94/sc2/src/libs/sound/decoders/dukaud.c)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
