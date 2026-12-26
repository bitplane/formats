---
id: pico-8-cartridge-text
name: "PICO-8 cartridge (text)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["p8"]
mime_types: []
platforms: []
developers: ["Lexaloffle Games"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool; original software"
status: researched
needs: ["samples", "a date"]
---

# PICO-8 cartridge (text)

A game for PICO-8, an imaginary game console, in one text file. Beside the program it holds the sprite sheet, the map, the sounds and a label picture, all written as rows of hexadecimal digits.

## How to recognise it

The first line is `pico-8 cartridge // http://www.pico-8.com`, the second is the word `version` and a number. Then come parts that start with a line such as `__lua__` or `__gfx__`.

## Versions and variants

- **Without the first lines:** shrinko8 also takes a file that starts with `__lua__`.
- **More colours:** the label may use 32 colours. See below.
- **`.p8.png`** is the same cartridge hidden in a picture: [PICO-8 cartridge PNG](../p/pico-8-cartridge-png.md).
- **`.p8.rom`** is the cartridge as 32 KB of plain memory.

## What opens it

| Program | What it does |
|---|---|
| [PICO-8](https://www.lexaloffle.com/dl/docs/pico-8_manual.html) | reads and writes; the program of the format. Its `EXPORT` command writes the sprite sheet and, with `-l`, the label as PNG |
| [picotool](https://github.com/dansanderson/picotool/blob/49808e5ddb21e886a5608a19c95ec3ca6f1ee541/pico8/game/formatter/p8.py) (Python) | reads and writes all parts |
| [shrinko8](https://github.com/thisismypassport/shrinko8/blob/c5e9977500f611742b933345b8224fb7be2ac382/pico_cart.py) (Python) | reads and writes, and converts to the other kinds of cartridge |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PICO-8 manual](https://www.lexaloffle.com/dl/docs/pico-8_manual.html): colours, sizes and memory layout; the text file is only named
- [p8.py](https://github.com/dansanderson/picotool/blob/49808e5ddb21e886a5608a19c95ec3ca6f1ee541/pico8/game/formatter/p8.py), [gfx.py](https://github.com/dansanderson/picotool/blob/49808e5ddb21e886a5608a19c95ec3ca6f1ee541/pico8/gfx/gfx.py) and [map.py](https://github.com/dansanderson/picotool/blob/49808e5ddb21e886a5608a19c95ec3ca6f1ee541/pico8/map/map.py): the reader and writer of picotool
- [pico_cart.py](https://github.com/thisismypassport/shrinko8/blob/c5e9977500f611742b933345b8224fb7be2ac382/pico_cart.py) and [pico_defs.py](https://github.com/thisismypassport/shrinko8/blob/c5e9977500f611742b933345b8224fb7be2ac382/pico_defs.py): the reader and writer of shrinko8

## Samples

None recorded yet.

## Original software

- [PICO-8](https://www.lexaloffle.com/pico-8.php)

## Related formats

- [PICO-8 cartridge PNG](../p/pico-8-cartridge-png.md)
- [TIC-80 cartridge](../t/tic-80-cartridge.md), of a similar console

## Technical specification

The text is UTF-8. Characters above 126 stand for the special signs of PICO-8, such as hearts, arrows and kana. Rows at the end of a part that hold only the values of an empty cartridge may be left out, and so may whole parts.

| Part | Rows | Each row |
|---|---|---|
| `__lua__` | any | the program. A line `-->8` starts a new tab of the editor |
| `__gfx__` | 128 | 128 digits, one for each pixel |
| `__label__` | 128 | 128 digits, one for each pixel |
| `__gff__` | 2 | 128 bytes of two digits: the flags of 256 sprites |
| `__map__` | 32 | 128 bytes of two digits: the number of a sprite for each place |
| `__sfx__` | 64 | 4 bytes of settings, then 32 notes of five digits |
| `__music__` | 64 | a byte with flags, a blank, then 4 bytes with the numbers of the sounds |

**Sprite sheet.** `__gfx__` is one picture of 128 × 128 pixels, from the top row down and from left to right. A digit is a colour from 0 to 15. The sheet holds 256 sprites of 8 × 8 pixels, 16 in a row. Sprite 0 is at the top left.

In the memory of the console, a byte holds two pixels and the left one is in the low four bits. So the digits of the text are in the other order than a dump of the memory.

**Map.** The map is 128 places wide. The file has the upper 32 rows. Rows 32 to 63 share their memory with the lower half of the sprite sheet, so they are written there, as pixels. The byte of a place is then two digits of `__gfx__`, with the low four bits first. One map row takes two rows of pixels.

**Label.** The picture for the cartridge, a copy of the screen. The digits `0` to `f` are the normal colours. The letters `g` to `v` are 16 more, with the numbers 16 to 31.

**Colours.** The palette isn't in the file. shrinko8 uses these values:

| Number | Red, green, blue | Number | Red, green, blue |
|---|---|---|---|
| 0 | `00 00 00` | 8 | `FF 00 4D` |
| 1 | `1D 2B 53` | 9 | `FF A3 00` |
| 2 | `7E 25 53` | 10 | `FF EC 27` |
| 3 | `00 87 51` | 11 | `00 E4 36` |
| 4 | `AB 52 36` | 12 | `29 AD FF` |
| 5 | `5F 57 4F` | 13 | `83 76 9C` |
| 6 | `C2 C3 C7` | 14 | `FF 77 A8` |
| 7 | `FF F1 E8` | 15 | `FF CC AA` |

The 16 more colours of the label are:

| Number | Red, green, blue | Number | Red, green, blue |
|---|---|---|---|
| 16 | `29 18 14` | 24 | `BE 12 50` |
| 17 | `11 1D 35` | 25 | `FF 6C 24` |
| 18 | `42 21 36` | 26 | `A8 E7 2E` |
| 19 | `12 53 59` | 27 | `00 B5 43` |
| 20 | `74 2F 29` | 28 | `06 5A B5` |
| 21 | `49 33 3B` | 29 | `75 46 65` |
| 22 | `A2 88 79` | 30 | `FF 6E 59` |
| 23 | `F3 EF 7D` | 31 | `FF 9D 81` |

## Open questions and notes

- shrinko8 fills short rows with zeros, ignores digits after the 128th pixel and skips blank rows. picotool leaves out every row of `__gfx__` that doesn't have exactly 128 digits.
- picotool only takes the digits `0` to `f` in the label, so it can't read one with the 16 more colours.
- shrinko8 also reads a `__map__` of up to 64 rows and puts the lower ones into the shared memory.
- shrinko8 keeps parts whose name starts with `__meta:`. What PICO-8 itself writes there wasn't looked up.
- A game can change the palette while it runs, so its sprites may look different on the screen.

## Sources

- Date: no source
- [PICO-8 manual](https://www.lexaloffle.com/dl/docs/pico-8_manual.html)
- [p8.py](https://github.com/dansanderson/picotool/blob/49808e5ddb21e886a5608a19c95ec3ca6f1ee541/pico8/game/formatter/p8.py)
- [gfx.py](https://github.com/dansanderson/picotool/blob/49808e5ddb21e886a5608a19c95ec3ca6f1ee541/pico8/gfx/gfx.py)
- [map.py](https://github.com/dansanderson/picotool/blob/49808e5ddb21e886a5608a19c95ec3ca6f1ee541/pico8/map/map.py)
- [pico_cart.py](https://github.com/thisismypassport/shrinko8/blob/c5e9977500f611742b933345b8224fb7be2ac382/pico_cart.py)
- [pico_defs.py](https://github.com/thisismypassport/shrinko8/blob/c5e9977500f611742b933345b8224fb7be2ac382/pico_defs.py)
