---
id: novalogic-kdv
name: "KDV video (NovaLogic)"
also_known_as: ["KDV", "xVDK", "KRL0"]
kinds: ["animation"]
extensions: ["kdv"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["NovaLogic"]
first_released: "<=1992"
date_basis: "sourced limit: the year of Comanche: Maximum Overkill"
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

# KDV video (NovaLogic)

The films in the flight and tank simulations of NovaLogic. The first ones are packed with simple runs. From Armored Fist on tiles of 4 × 4 pixels with few colours are used, first with a palette, in the end with true colour.

## How to recognise it

The files of Comanche: Maximum Overkill start with `KRL0`, and `KDV0` stands at offset 8. All later ones start with `xVDK`.

## Versions and variants

| Game | Start | Difference |
|---|---|---|
| Comanche: Maximum Overkill (1992) | `KRL0` | runs, see the end of the specification |
| Armored Fist (1994) | `xVDK` | tiles with four colours store only three of them |
| Werewolf vs. Comanche (1995) | `xVDK` | all four are stored |
| Comanche Gold | `xVDK` | the code 3 repeats the last kind of tile; sound |
| newer games | `xVDK`, frames `i42K` | true colour |

Nothing in the file tells the variants with a palette from each other. Only the size of the head is a hint.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts all variants. The user has to choose one of `kdv-c`, `kdv-af`, `kdv-wc`, `kdv-cg` and `kdv24` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), files `src/input/decoders/kdv.rs` and `src/input/decoders/kdv_c.rs`: a reader

## Samples

- [Armored Fist](https://archive.org/details/Armored_Fist_1994_Nova_Logic): the folder `FISTDATA` has films such as `EWIN.KDV`, `TITLE.KDV` and `WCAMP.KDV`, all of October 1994

## Original software

- [Armored Fist](https://archive.org/details/Armored_Fist_1994_Nova_Logic) (NovaLogic, 1994, DOS): disc
- [Comanche: Maximum Overkill](https://archive.org/details/001397-ComancheMaximumOverkill) (NovaLogic, 1993, DOS): floppy disks
- [Comanche CD](https://archive.org/details/msdos_Comanche_CD_1994) (NovaLogic, 1994, DOS)
- [Armored Fist 2](https://archive.org/details/Nova_ArmoredFist2_USA) (NovaLogic): the American disc
- [F-22 Raptor](https://archive.org/details/F-22_Raptor_1997_Nova_Logic) (NovaLogic, 1997, Windows): disc

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**`xVDK`.** The file is a row of parts: name (4 letters), size with these 8 bytes (4), data. The first part has a size of 0x14 or 0x1C:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `xVDK` |
| 4 | 4 | size |
| 8 | 4 | width, a multiple of 4 |
| 12 | 4 | height, a multiple of 4 |
| 16 | 4 | number of frames |
| 20 | 4 | only with 0x1C: **half** the number of frames in a second. Without it the tool takes 12 frames |
| 24 | 4 | only with 0x1C: flags. The highest bit means that there is no sound |

| Name | Data |
|---|---|
| `iVDK` | frame with 256 colours |
| `i42K` | frame with true colour |
| `pVDK` | palette from colour 0 on, red, green, blue up to 255 |
| `sVDK` | sound for two channels: twice a part `SAMP` with the size of its samples (4 bytes), 8 unknown bytes and samples of 8 bits without a sign, first left, then right. 22,050 samples in a second |

**Frame.** For each tile of 4 × 4, from left to right and from top to bottom, there is a code of 2 bits. A byte holds four of them, the lowest first. It is read when it is needed, between the other data. Patterns go row by row from the lowest bit on. **The colour 0 is never drawn**; the old pixel stays.

| Code | Armored Fist and Werewolf vs. Comanche |
|---|---|
| 0 | four colours, then a pattern of 4 bytes with 2 bits for each pixel. In Armored Fist the first colour is always 0 and isn't stored |
| 1 | two colours, then a pattern of 2 bytes with 1 bit for each pixel |
| 2 | a colour for the whole tile. If it is 0, 16 plain pixels follow |
| 3 | the tile stays as it was |

| Code | Comanche Gold |
|---|---|
| 0 | as above, with four colours |
| 1 | as above. But if both colours are the same, 16 plain pixels follow, and these two colours are forgotten |
| 2 | a colour for the whole tile. 0 = the tile stays as it was |
| 3 | the last kind of tile again, with the same colours. Only a new pattern follows, or nothing after code 2 |

**True colour (`i42K`).** The codes are those of Comanche Gold with colours of 3 bytes, red, green, blue. A colour that is read for the codes 0 to 2 can be short: if the first byte is 0x80 or more, it is the number + 0x80 of one of 128 stored colours. Otherwise it is the red, and green and blue follow. Colours that are read in full for the codes 1 and 2 are stored, one place after another from 0 on, and after 127 again at 0. For the code 0 they aren't stored. The store is emptied before each frame.

The plain pixels of code 1 are found in another way: they follow after six bytes of 0. They always have 3 bytes. Black isn't drawn.

**`KRL0`.** All offsets count from byte 8:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `KRL0` |
| 4 | 4 | size of the file less 8 |
| 8 | 4 | `KDV0` |
| 12 | 4 | the same size again |
| 16 | 4 | number of frames n |
| 20 | 4 | offset of the first frame |
| 24 | 4 | offset of the palette, 768 bytes, up to 255 |
| 28 | 4 | width |
| 32 | 4 | height |
| 36 | 4n | offsets of the frames |

Each frame is a whole picture, packed row by row: a byte below 0xC0 is a pixel, a higher one means that byte − 0xC0 pixels get the colour that follows. The tool shows 12 frames in a second.

## Open questions and notes

- Since the first byte of a full colour must be below 0x80, the red of the pictures with true colour ends at 127, except in plain pixels.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Comanche:_Maximum_Overkill>
- Years of the other games: <https://en.wikipedia.org/wiki/Armored_Fist> and <https://en.wikipedia.org/wiki/Werewolf_vs._Comanche>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
