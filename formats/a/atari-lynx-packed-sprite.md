---
id: atari-lynx-packed-sprite
name: "Atari Lynx packed sprite"
also_known_as: ["sprpck sprite"]
kinds: []
extensions: [".spr"]
mime_types: []
platforms: ["Atari Lynx"]
developers: []
first_released: "<=1997"
date_basis: "sourced limit: the source of sprpck says it was written on 17 February 1997; the console is older"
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

# Atari Lynx packed sprite

The picture data of a sprite as the graphics chip of the Atari Lynx reads them, the hand-held game console. The converter sprpck writes them to files for use in games.

## How to recognise it

There is no signature, and width, height and number of colours are not in the file. Following the line lengths from byte 0 must lead to a 0 byte at the end.

## Versions and variants

sprpck can also write the same data as an object file for the cc65 compiler. A line may be packed, or all of the sprite may be stored without packing. The two kinds cannot be told apart from the data: a bit in the game's own sprite table says which it is.

## What opens it

| Program | What it does |
|---|---|
| [Handy, libretro version](https://github.com/libretro/libretro-handy/blob/bc55d462f0b2d6b073ea93dc552ebd73cec60fd1/lynx/susie.cpp) | an emulator of the console; draws such sprites as part of a game, but does not open single files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [sprpck.c](https://github.com/42Bastian/sprpck/blob/9992cb675ebb76e357f8f5f132d09231182b4b3e/src/sprpck.c): the converter, by Bastian Schick and Matthias Domin
- [README.md](https://github.com/42Bastian/sprpck/blob/9992cb675ebb76e357f8f5f132d09231182b4b3e/README.md): how to use it
- [susie.cpp](https://github.com/libretro/libretro-handy/blob/bc55d462f0b2d6b073ea93dc552ebd73cec60fd1/lynx/susie.cpp): the sprite drawing of the emulator Handy, functions `LineInit` and `LineGetPixel`

## Samples

None recorded yet.

## Original software

sprpck. It reads PCX, BMP, Atari ST PI1, raw pixels and a text form, and writes the sprite and its palette as separate files.

## Related formats

- [DEGAS image](../d/degas-image.md): PI1, one of the formats it can read

## Technical specification

From sprpck, compared with the drawing code of Handy.

The data are a chain of lines. Each begins with one byte, the **distance** to the next line, counted from this byte itself:

| Distance | Meaning |
|---|---|
| 0 | end of the sprite |
| 1 | no pixels: go on with the next quarter |
| 2 or more | this byte and the pixel data after it |

A sprite is drawn from a middle point outwards, in up to four quarters: right and down, right and up, left and up, left and down. In the left quarters the pixels run from the middle to the left.

Pixel data are a stream of bits, the highest bit of a byte first. A pixel has 1 to 4 bits.

- **Unpacked**: only the pixels.
- **Packed**: groups that begin with 1 bit for the kind and 4 bits for a number n. Kind 1: n + 1 pixels follow. Kind 0: one pixel follows, which is repeated n + 1 times.

In Handy a kind bit of 0 with n = 0 ends the line. Otherwise the line ends where the distance says. sprpck adds an empty byte if the last bit used in a line's last byte is 1, to get round a fault of the chip.

The bits per pixel, the size on the screen and the table that turns pixel values into palette numbers are in the sprite table of the game, not in the file.

## Open questions and notes

None recorded yet.

## Sources

- [sprpck.c](https://github.com/42Bastian/sprpck/blob/9992cb675ebb76e357f8f5f132d09231182b4b3e/src/sprpck.c)
- [README.md](https://github.com/42Bastian/sprpck/blob/9992cb675ebb76e357f8f5f132d09231182b4b3e/README.md)
- [susie.cpp](https://github.com/libretro/libretro-handy/blob/bc55d462f0b2d6b073ea93dc552ebd73cec60fd1/lynx/susie.cpp)
