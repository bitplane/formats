---
id: c64-nufli-editor
name: "C64 NUFLI"
also_known_as: ["New Underlayed Flexible Line Interpretation", "NUFLI Editor"]
kinds: ["raster"]
extensions: ["nuf", "nup"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Crest"]
first_released: "2009"
date_basis: "sourced"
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

# C64 NUFLI

A still picture for the Commodore 64 with 320 × 200 pixels and all 16 colours. NUFLI stands for "New Underlayed Flexible Line Interpretation". The group Crest made it in 2009.

The computer allows two colours for each 8 × 8 pixels at this resolution. NUFLI sets them anew for every second row, and lays sprites (movable objects) under the whole picture for a third colour. The file is a copy of the computer's memory and includes the program that shows it.

## How to recognise it

There is no signature. The extension is `.nuf`, or `.nup` for packed files. A plain file has exactly 23,042 bytes and starts with `00 20`, the address `$2000`. A packed one has `FD` as its third byte.

Many NUFLI pictures are self-unpacking programs with the extension `.prg`. They need a C64 or an emulator: the picture is in the memory from `$2000` to `$79FF` after the program has run.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| NUF | not found | Plain | [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| NUP | not found | Packed; read from the end to the start, with a mark in the fourth byte | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one size, 23,042 bytes, and the packed kind |
| GoDot | reads the plain kind with its loader "NuFLI" |
| NUFLIX Studio | reads `.nuf` and makes such pictures |
| pynuvie | reads and writes the plain kind; the left 24 pixels only in part. It is a library for [Nuvie](../n/nuvie.md) videos. More than half of the commits in its repository are marked as written with Claude |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [C64-Wiki: NUFLI](https://www.c64-wiki.com/wiki/NUFLI): history, how the colours come about, place in memory, how to save a picture. The [German page](https://www.c64-wiki.de/wiki/NUFLI) has a drawing of the sprites
- [RECOIL's `DecodeNuf` and `DecodeNup`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12370): both kinds
- [GoDot's loader](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_NuFLI.a), 2017, in assembly language: written together with one of the makers of the format
- [NUFLIX Studio's manual](https://github.com/cobbpg/nuflix-studio/blob/b33f4d93875a3fdbabaf52216811962847fdfcf1/manual/manual.md): how to save a picture from an emulator, and what this program makes
- [pynuvie: the NUVIE file format](https://github.com/anarkiwi/pynuvie/blob/8b8dd7e8b7a528a9587677e4bafd5597111a080a/docs/FORMAT.md): has a part on the still picture

## Samples

None recorded yet.

## Original software

- NUFLI editor by Crest. The C64-Wiki shows version 1.11 of 2010 and links version 1.12 on CSDb.
- Mufflon, a converter to NUFLI for modern computers, also by Crest. It is on CSDb too.

## Related formats

- [Nuvie](../n/nuvie.md): a video made of such pictures
- [MUFLI Editor](../c/c64-mufli-editor.md): a similar format for a narrower picture
- [MUIFLI Editor](../c/c64-muifli-editor.md): two MUFLI pictures shown in turn

## Technical specification

The offsets are those in the plain file. The first two bytes are the address `$2000`, low byte first. The byte for the address *a* is at *a* − `$2000` + 2. This follows RECOIL's code.

The memory has two halves. The first 128 rows of the picture come from `$4000` to `$7FFF`, the other 72 from `$2000` to `$3FFF`.

| Address | Content |
|---|---|
| `$2000`, `$2400`, `$2800`, `$2C00` | colours of the rows 128–199, four tables |
| `$2400`, `$2480`, `$2800`, `$2880`, `$2C00`, `$2C80` | colour changes of the sprites, six lists |
| `$3000` | start of the program that shows the picture |
| `$3400`–`$3F3F` | pixels of the rows 128–199 |
| `$3FF0`, `$3FF1`, `$3FF6`, `$3FF7` | first colours of the sprites at the left edge |
| `$4000`–`$5FFF` | colours of the rows 0–127, eight tables of 1,024 bytes |
| `$6000`–`$73FF` | pixels of the rows 0–127 |

The patterns of the sprites lie in the space between.

### Pixels

The picture has 25 bands of eight rows. A band is stored as 40 blocks of 8 × 8 pixels from left to right, each with 8 bytes from top to bottom. The highest bit is the left pixel. The byte for column *c* (0–39) of row *y* is at `$6000` + (*y* div 8) × 320 + *c* × 8 + *y* mod 8 for the first 128 rows, and at `$2000` + the same number for the others.

### Colours of the pixels

A table of colours has one byte for each of 40 columns and 25 block rows; the number in the table is (*y* div 8) × 40 + *c*. The high half is the colour of a set bit, the low half that of a zero bit where no sprite shows. Which table counts depends on the row:

- Rows 0–127: rows 0 and 1 of each 16 use the table at `$5C00`, rows 2 and 3 the one at `$5800`, and so on down to `$4000` for rows 14 and 15.
- Rows 128–199: the table is `$2000` + `$400` × *k*. *k* is the last two bits of *y* div 2, and of *y* div 2 + 1 from row 168 on.

In the three columns at the left edge only the first two rows of each block take their colours from the table. In the other six rows both colours are 15 (light grey), a limit of the graphics chip.

### Sprites

The last eight bytes of each table of 1,024 bytes are the numbers of eight sprite patterns for the rows of that table:

| Byte | Sprite | Place in the picture |
|---|---|---|
| `$3F8` | 0 | columns 0–2, single width |
| `$3F9`–`$3FE` | 1–6 | columns 3–38, six columns each, twice as wide |
| `$3FF` | 7 | columns 0–2, under sprite 0, two bits for each two pixels |

Column 39 has no sprite.

A pattern has 64 bytes. It starts at `$4000` + 64 × number for the first 128 rows and at 64 × number for the others. It has three bytes for each row of the sprite. The byte within the pattern is

((*y* + 47) div 2) × 3 + *b* + *e*, of which only the last six bits count.

*b* is the byte in the row (0–2). *e* is 0 up to row 122, 1 for the rows 123–164 and 2 from row 165 on. So every row of a pattern stands for two rows of the picture, and the unused 64th byte is stepped over.

A sprite only shows where the bit of the picture is zero:

1. In columns 3–38 a set bit of the sprite gives the colour of that sprite, for two pixels side by side.
2. In columns 0–2 a set bit of sprite 0 gives its colour. Where it is zero, the two bits of sprite 7 choose: 1, 2 or 3 is one of three further colours, 0 leaves the low half from the table.

### Colours of the sprites

At row 0 the sprites 1–6 have the colour in the first byte of their list; the lists are at `$2400`, `$2480`, `$2800`, `$2880`, `$2C00` and `$2C80`. Sprite 0 starts with the byte at `$3FF7`. Sprite 7 starts with `$3FF1`, `$3FF6` and `$3FF0` for the bit pairs 1, 2 and 3.

From row 1 on, entry (*y* + 1) div 2 of each list can change a colour. The high half says which one, the low half is the new colour:

| High half | Changes |
|---|---|
| 0 | the sprite that owns the list |
| 5 | sprite 7, bit pair 1 |
| 6 | sprite 7, bit pair 3 |
| 7 | sprite 0 |
| 14 | sprite 7, bit pair 2 |

Other values change no colour. A change with 0 happens at the first of the two rows with that entry, the odd one. The other changes happen at the odd row when they stand in the first list, and at the even row after it when they stand in one of the other five.

### Packed files

Byte 2 is `FD` and byte 3 is a mark. The file is read from its last byte backwards, and the picture is filled from its last byte to its first. A byte that isn't the mark stands for itself. After the mark come, still going backwards, a count and a value; the value is repeated count times, and a count of 0 means 256. The result has 23,040 bytes, the plain file without its address.

## Open questions and notes

The C64-Wiki gives the end of the picture as `$7A00`. The plain file ends one byte before, at `$79FF`.

## Sources

- Date: no source that could be opened; the first survey named <https://csdb.dk/release/?id=93315>, a site that refuses automated readers
- [recoil: `recoil.fu` line 12370](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12370)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- [C64-Wiki: NUFLI](https://www.c64-wiki.com/wiki/NUFLI)
- [German page](https://www.c64-wiki.de/wiki/NUFLI)
- [GoDot's loader](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_NuFLI.a)
- [NUFLIX Studio's manual](https://github.com/cobbpg/nuflix-studio/blob/b33f4d93875a3fdbabaf52216811962847fdfcf1/manual/manual.md)
- [pynuvie: the NUVIE file format](https://github.com/anarkiwi/pynuvie/blob/8b8dd7e8b7a528a9587677e4bafd5597111a080a/docs/FORMAT.md)
