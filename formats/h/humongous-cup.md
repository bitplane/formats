---
id: humongous-cup
name: "CUP animation (Humongous Entertainment)"
also_known_as: ["BEAN"]
kinds: ["animation"]
extensions: ["cup"]
mime_types: []
platforms: ["Windows"]
developers: ["Humongous Entertainment"]
first_released: "<=1998"
date_basis: "sourced limit: the date of a file on a demo disc"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# CUP animation (Humongous Entertainment)

Animations with 256 colours that Humongous Entertainment used to show previews of its children's games. The file is a nest of blocks with names of four letters. The changes of a frame are run lengths, often packed once more with LZSS.

## How to recognise it

The first four letters are `BEAN`, and `HEAD` stands at offset 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the files |
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the animation into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ScummVM: cup_player_he.cpp](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/scumm/he/cup_player_he.cpp)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/cup.rs`

## Samples

- `DEMOS/BASEDEMO/BASEDEMO.CUP` (10,044,774 bytes, 22 July 1998) on the [Demo Sampler of 1998](https://archive.org/details/demosampler_H1721)

## Original software

- [Demo Sampler, autumn 1998](https://archive.org/details/demosampler_H1721), Windows, part number 04-00000H1721
- [Interactive Demo Sampler](https://archive.org/details/he-sampler), 1996; whether it has `.cup` files is not known

None of them was opened for this page.

## Related formats

None known.

## Technical specification

A block has a name (4 letters), its size with these 8 bytes (4 bytes, **high** byte first) and data. All other numbers have the low byte first. The whole file is one block `BEAN`. In it:

| Block | Data |
|---|---|
| `HEAD` | time of a frame in thousandths of a second (2 bytes), width (2), height (2) |
| `RGBS` | palette: red, green, blue up to 255 |
| `SFXB` | sounds: a block `WRAP`, in it a block `OFFS` with the offset of each sound (4 bytes), then a block `DATA` for each sound with samples of 8 bits without sign, 11,025 in a second |
| `DATA` | the frames, each a block `BLOK` |

**Blocks in `BLOK`:**

| Block | Data |
|---|---|
| `RATE` | new time of a frame (2 bytes) |
| `RGBS` | new palette |
| `SNDE` | starts a sound: flags (4 bytes), number of the sound from 1 on (2), unknown (2), 0x8000 (2). The number 0xFFFF stops the last one |
| `TOIL` | commands, see below |
| `FRAM` | changes of a rectangle |
| `SRLE` | changes in another packing |
| `LZSS` | a packed block `FRAM` or `SRLE` |

**`FRAM`** starts with a byte of flags.

| Flag | Data |
|---|---|
| 0x01 | a byte with a kind follows. Both readers don't know any |
| 0x02 | left, top, right, bottom of the rectangle (2 bytes each), right and bottom belong to it. Without the flag it is the whole picture |
| 0x80 | the packed rows follow |

Each row of the rectangle has a size (2 bytes) and steps:

| Low bits of the byte | Meaning |
|---|---|
| 1 | skip byte / 2 pixels |
| 10 | byte / 4 + 1 pixels get the colour that follows |
| 00 | byte / 4 + 1 plain pixels follow |

A filling byte can stand at the end so that the size is even.

**`SRLE`** has the rectangle that is changed (four numbers as above), 32 colours, and the number of pixels (4 bytes). The steps go over the **whole** picture from the top left on, not over the rectangle:

| Low bits of the byte | Meaning |
|---|---|
| 1 | skip byte / 2 pixels. If that is 0, the next 2 bytes + 1 are the number |
| 00 | skip byte / 4 + 1 pixels |
| 010 | one pixel with the colour byte / 8 of the 32 |
| 110 | byte / 8 pixels get the colour that follows. If that is 0, a byte with the number − 1 comes before the colour |

**`LZSS`** has a block `LZHD` with 0x2000 (4 bytes) and the size after unpacking (4 bytes), then a block `DATA`. Its data start with two offsets (4 bytes each) that count from the start of these data: the first leads to the plain bytes, the second to the copies. After the offsets come the flags. A flag byte has 8 flags, the lowest first. 1 takes one plain byte. 0 takes a copy of 2 bytes: the low 12 bits are the place in a window, the high 4 bits + 2 the length. The place 0 ends the data. The window has 4096 bytes filled with 0, and writing starts at **1**.

**`TOIL`:** number of commands (2 bytes). For each its size (1 byte, or 0 and then 2 bytes) and its number (1 byte, or 0 and then 2 bytes). Command 1 waits until the sounds are over and ends the film. Command 7 has 4 bytes with a sound channel and waits for it.

## Open questions and notes

- The two readers disagree about the flags of `SNDE`. In ScummVM bit 0 repeats the sound, and bit 1 stops the same sound if it is still playing. The Rust tool repeats the sound if bit 1 is **not** set. ScummVM's names look more likely, because the Rust tool also treats the commands 1 and 7 as "stop" only.
- Both agree about the pictures.

## Sources

- Date, as a limit: [file list of the Demo Sampler](https://archive.org/details/demosampler_H1721)
- [ScummVM: cup_player_he.cpp](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/scumm/he/cup_player_he.cpp)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
