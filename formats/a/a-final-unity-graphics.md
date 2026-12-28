---
id: a-final-unity-graphics
name: "A Final Unity graphics"
also_known_as: ["Star Trek: The Next Generation - A Final Unity sprites"]
kinds: ["game graphics, sprite or bitmap font", "animation"]
extensions: ["spr", "mrg", "rm", "fon"]
mime_types: []
platforms: ["DOS"]
developers: ["Spectrum HoloByte"]
first_released: "<=1995"
date_basis: "sourced limit: Wikipedia, date of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples", "second reader", "software that opens it"]
---

# A Final Unity graphics

The pictures of the adventure game Star Trek: The Next Generation – A Final Unity. The sprites (`.spr`) are small programs: they hold packed pictures together with waiting times, sounds, jumps and positions. The other files are simple: backgrounds (`.rm`), sets of small pictures (`.mrg`), letters (`.fon`) and pointers.

## How to recognise it

A sprite starts with the letters `TRPS`, which is `SPRT` backwards. `TSIL` (`LIST`) follows at offset 12. The other files have no fixed start.

## Versions and variants

- **Sprites:** `.spr`
- **Backgrounds:** `.rm`, and at least one file with the ending `.ast`
- **Sets of pictures:** `.mrg`, for buttons and other parts of the screen
- **Letters:** `font0.fon` to `font9.fon`
- **Pointers:** `cursor.dat` and `waitcurs.dat`
- **Palette:** `STANDARD.PAL`

## What opens it

No finished program was found. The unfinished engine named under Documentation has code for all of these files.

## Documentation

- [sprite.cpp](https://github.com/fuzzie/unity/blob/71961f6c59f47a8eae95842b3bbf2f8606768485/sprite.cpp), the sprite reader of an unfinished ScummVM engine for the game
- [graphics.cpp](https://github.com/fuzzie/unity/blob/71961f6c59f47a8eae95842b3bbf2f8606768485/graphics.cpp) in the same engine: backgrounds, sets, letters, pointers and palette

## Samples

- [The disc of the game](https://archive.org/details/sttng_finalunity), inside `STARTREK.iso`: `LEGALEZE.SPR`. It was not opened

## Original software

- [Star Trek: The Next Generation, A Final Unity](https://archive.org/details/sttng_finalunity) (1995) for DOS
- [Demo](https://archive.org/details/StarTrekTheNextGenerationAFinalUnity_1020) (1995)

Neither was opened for this page. The game only reads the files.

## Related formats

- [FVF film (Spectrum Holobyte)](../s/spectrum-holobyte-fvf.md): the films of the same game

## Technical specification

Numbers have the low byte first. The names of parts are written backwards in the file; here they stand the right way round. All of this comes from one engine.

**Parts of a sprite.** Each part has a name (4 bytes), its size with these 8 bytes (4 bytes), then its data. The file is one `SPRT` part: a value of 0x1000 (4 bytes), then a `LIST` part.

**`LIST`:** a number of entries (4 bytes) and that many offsets (4 bytes each), counted from the start of the `LIST` part. Each says where an animation starts; 0 means that there is none. The parts of the animations follow.

| Part | Data | Meaning |
|---|---|---|
| `COMP` | picture | show this picture |
| `SCOM` | picture | a picture for speech, such as a moving mouth |
| `RGBP` | 768 bytes | new palette: 256 colours, red, green, blue, each 0 to 63 |
| `POSN` | x, y | position of the sprite |
| `RPOS` | x, y, signed | shift of the sprite |
| `MPOS` | x, y, signed | position of the mouth |
| `TIME` | 4 bytes | wait |
| `RAND` | 2 × 4 bytes | wait for a random time: range, and a fixed part |
| `JUMP` | 4 bytes | go on with another animation |
| `SETF` | 4 bytes | set a flag, 0 to 4 |
| `OBJS` | 4 bytes | set the state of the object that the sprite belongs to |
| `DIGI` | sound data | a sound |
| `SNDF` | 24 bytes | a sound by its name: probably loudness, 0, name of 16 bytes |
| `PLAY`, `SNDW`, `SILE` | none | play the sound, wait for its end, stop it |
| `STAT`, `MASK` | none | change to a still picture; change to a mask |
| `PAUS`, `EXIT`, `MARK`, `BSON` | none | pause; end; a mark; not known |

**Picture in `COMP` and `SCOM`**

| Offset | Bytes | Content |
|---|---|---|
| 0 | 4 | width |
| 4 | 4 | height |
| 8 | 2 | 0x0D, once 0xED; 0 is another way of packing that isn't known |
| 10 | 2 | way of storing: 1, 2 or 3 |
| 12 | | data |

With 3, the data is a distance of 4 bytes. It leads back from this `COMP` part to an earlier one that has the picture. Ways 1 and 2 are strings of bits, highest bit first. They give the pixels row by row, from the top. Colour 13 is see-through.

**Way 2.** Two bits tell what follows:

| Bits | Then | Result |
|---|---|---|
| 00 | *n* (8 bits) | *n* + 1 see-through pixels |
| 01 | colour (8) | one pixel |
| 10 | colour (8), *n* (3) | *n* + 1 pixels |
| 11 | colour (8), *n* (8) | *n* + 1 pixels |

**Way 1.** A row of one bits, ended by a zero, tells what follows. Some steps give a colour as a difference from the last one.

| Bits | Then | Result |
|---|---|---|
| 0 | *d* (3 bits) | one pixel: last colour + 1 + *d* for *d* below 4, otherwise last colour + 3 - *d* |
| 10 | *d* (2), *n* (3) | *n* + 1 pixels: last colour + 1, + 2, - 1 or - 2 for *d* = 0, 1, 2, 3 |
| 110 | *c* (7), *n* (1) | *n* + 1 pixels of colour *c* + 128 |
| 1110 | *n* (5) | *n* + 1 see-through pixels |
| 11110 | *c* (7), *n* (4) | *n* + 1 pixels of colour *c* + 128 |
| 111110 | colour (8), *n* (8) | *n* + 1 pixels |
| 111111 | one more bit, unused | as many see-through pixels as the picture is wide |

After a see-through run the last colour is 13. At the start it is 0.

**Backgrounds.** 128 colours of red, green, blue (0 to 63), then the pixels, one byte each, 640 in a row. The engine reads 480 rows; some files seem to be padded with black to that height. The palette of the screen is made of these 128 colours and, from 128 on, those of `STANDARD.PAL`.

**`.mrg`:** a number of pictures (2 bytes) and an offset for each (4 bytes, from the start of the file). Each picture has a width and a height (2 bytes each) and its pixels, one byte each. The pointer files hold such pictures one after another without a table. `waitcurs.dat` has one extra byte at the end.

**`.fon`**

| Offset | Bytes | Content |
|---|---|---|
| 0 | 1 | 1 |
| 1 | 1 | height |
| 2 | 1 | first character |
| 3 | 1 | last character |
| 4 | 2 | size of a character's data with the width byte |
| 6 | 1 | 0 |
| 7 | 1 | 1; with 0 the file has another structure that isn't known |
| 8 | 1 | bytes per row |
| 9 | | for each character its width (1 byte) and its pixels, one byte each |

## Open questions and notes

- The authors of the engine marked several parts as guesses, among them what `SETF`, `MARK` and `SNDF` do.

## Sources

- Date and developer: [Wikipedia: A Final Unity](https://en.wikipedia.org/wiki/Star_Trek:_The_Next_Generation_%E2%80%93_A_Final_Unity)
- [sprite.cpp](https://github.com/fuzzie/unity/blob/71961f6c59f47a8eae95842b3bbf2f8606768485/sprite.cpp)
- [graphics.cpp](https://github.com/fuzzie/unity/blob/71961f6c59f47a8eae95842b3bbf2f8606768485/graphics.cpp)
