---
id: canon-bjc
name: "Canon BJC printer raster"
also_known_as: ["Canon raster command mode"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Canon"]
first_released: "<=1996"
date_basis: "sourced limit: a change note of 28 February 1996 in Ghostscript's driver for these printers"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Canon BJC printer raster

Print data of Canon's Bubble Jet colour printers, such as the BJC-600 and BJC-800. The file is the list of commands that the printer gets: each row of the picture is sent once for every ink. Later PIXMA models use an extended form of the same commands.

## How to recognise it

Commands are `ESC (` with one letter. A job made by Ghostscript or Gutenprint has the bytes `1B 5B 4B 02 00 00 0F` near the start.

## Versions and variants

- **BJC rows**: one row and one ink at a time (command `A`). BJC-600, 610, 620, 800, 4000 and others.
- **Blocks of rows**: later models, for example many of the PIXMA range, get several rows of one ink together (commands `I`, `J`, `L` and `F`).
- **Indexed pictures**: `ESC (f`, on the BJC-7000 in Ghostscript's table of models.

Ghostscript's table shows that the models differ a lot in what they understand: resolutions of 90 to 720 dpi on a base of 360, or 300 to 1200 on a base of 300, extended margins, moves by rows, and the picture format command.

## What opens it

| Program | What it does |
|---|---|
| [unprint](https://github.com/RobertKrawitz/gutenprint-mirror/blob/d5d97f71f34f46ebd5bbb9ef15e80aa357d5165d/test/unprint.c), in Gutenprint's folder `test` | makes a PPM picture from printer data. It reads Canon's commands when the environment variable `UNPRINT` is `canon` |
| [bjc-unprint](https://github.com/RobertKrawitz/gutenprint-mirror/blob/d5d97f71f34f46ebd5bbb9ef15e80aa357d5165d/test/bjc-unprint.c), in the same folder | makes an XBM picture for each ink |
| [pixma_parse](https://github.com/RobertKrawitz/gutenprint-mirror/blob/d5d97f71f34f46ebd5bbb9ef15e80aa357d5165d/test/pixma_parse.c), in the same folder | lists the commands and makes a PPM picture. For later models too, with their XML before and after the data |
| [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevcdj.c) | writes it (devices `bjc600`, `bjc800` and others) |
| [Gutenprint](https://github.com/RobertKrawitz/gutenprint-mirror/blob/d5d97f71f34f46ebd5bbb9ef15e80aa357d5165d/src/main/print-canon.c) | writes it for many Canon models |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [gdevcdj.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevcdj.c): Ghostscript's driver for the BJC-600 and BJC-800
- [gdevbjcl.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevbjcl.c) and [gdevbjcl.h](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevbjcl.h): Ghostscript's list of the commands and of the models that know them
- [print-canon.c](https://github.com/RobertKrawitz/gutenprint-mirror/blob/d5d97f71f34f46ebd5bbb9ef15e80aa357d5165d/src/main/print-canon.c): Gutenprint's driver, with comments on what is known and what is guessed
- [Canon BJC-5000 service manual](https://archive.org/details/printermanual-canon-bjc-5000-service-manual) (1998): how the printer works, not the commands

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [CaPSL and LIPS (Canon printer languages)](../c/capsl-lips.md): the language of Canon's laser printers
- [Epson Printer Bitmaps](../e/epson-printer-bitmaps.md): the same task on Epson printers
- [UFR II (Canon)](../c/canon-ufr.md): a later Canon printer language

## Technical specification

From the drivers in Ghostscript and Gutenprint, which agree on these points.

A command is `ESC (`, a letter, a 2-byte count, low byte first, and that many bytes. Numbers inside the data have the high byte first.

| Command | Data |
|---|---|
| `ESC [K` | count 2, then `00 0F`: back to the starting state |
| `ESC @` | reset |
| `ESC (a` | raster mode: 1 on, 0 off |
| `ESC (b` | packing: 0 none, 1 PackBits |
| `ESC (c` | print method: paper and quality; 1 to 3 bytes, different from model to model |
| `ESC (d` | resolution: vertical, then horizontal, 2 bytes each. When both are the same, Ghostscript sends the number only once |
| `ESC (e` | go down: 2 bytes; Gutenprint also sends 4 |
| `ESC (g` | page length and margins |
| `ESC (l` | paper supply and paper type |
| `ESC (t` | picture format: bits per dot and inks |
| `ESC (A` | one row of one ink: a letter for the ink, then the row |
| 0C (hex) | end of the page |

**A row.** The letter after `ESC (A` is `C`, `M`, `Y` or `K`. Gutenprint also uses the small letters `c`, `m`, `y` and `k` for a second set of inks. The count includes the letter. A byte 0D (carriage return) follows the row and is not counted. Both drivers pack the rows with PackBits: a count byte of 0 to 127 is followed by that many bytes plus one, and a negative count −n means that the next byte stands n + 1 times. In the simple form a 1 bit is a dot and the highest bit is on the left. After all inks of a row, `ESC (e` with the value 1 goes on to the next one; larger values skip empty rows.

**Blocks.** `ESC (I` with 1 turns them on, `ESC (J` gives the number of rows in a block, and `ESC (L` lists the letters of the inks in their order. Each `ESC (F` then holds one block of one ink. Every row in it is packed on its own and ends with the byte 80 (hex). A last block that is too short is filled up with empty rows.

## Open questions and notes

- The bytes of `ESC (c`, `ESC (l`, `ESC (m`, `ESC (p` and `ESC (t` depend on the model. Gutenprint's comments say that several of them are guesses.
- With more than one bit per dot, Gutenprint can put 3 or 5 dots into one byte. This is not described here.

## Sources

- Readers: [unprint.c](https://github.com/RobertKrawitz/gutenprint-mirror/blob/d5d97f71f34f46ebd5bbb9ef15e80aa357d5165d/test/unprint.c), [bjc-unprint.c](https://github.com/RobertKrawitz/gutenprint-mirror/blob/d5d97f71f34f46ebd5bbb9ef15e80aa357d5165d/test/bjc-unprint.c) and [pixma_parse.c](https://github.com/RobertKrawitz/gutenprint-mirror/blob/d5d97f71f34f46ebd5bbb9ef15e80aa357d5165d/test/pixma_parse.c)
- Date: [gdevcdj.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevcdj.c)
- [gdevbjcl.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevbjcl.c)
- [gdevbjcl.h](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevbjcl.h)
- [print-canon.c](https://github.com/RobertKrawitz/gutenprint-mirror/blob/d5d97f71f34f46ebd5bbb9ef15e80aa357d5165d/src/main/print-canon.c)
