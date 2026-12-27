---
id: vector-06c-screen
name: "Vector-06C screen"
also_known_as: []
kinds: ["raster"]
extensions: ["scr"]
mime_types: []
platforms: ["Vector-06C"]
developers: []
first_released: "1987"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "documentation"]
---

# Vector-06C screen

Pictures for the Vector-06C, a Soviet home computer of 1987. The screen memory is known; the layout of the file is not.

## How to recognise it

Not known. A plain copy of a screen with 16 colours would be 32,768 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [DaDither](https://www.dadither.com/) | converts pictures for this computer, Windows; its viewer plug-in lists the ending `.scr` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [vector06.cpp](https://github.com/mamedev/mame/blob/700b394169920d073f79ebe3bcd738b9b3d1570e/src/mame/ussr/vector06.cpp), the emulator MAME
- [Vector.cpp](https://github.com/vpyk/emu80v4/blob/1e587dc838ab1fbbac5b1bbb12a8841b7e114c54/src/Vector.cpp), the emulator Emu80
- [Wikipedia: Vector-06C](https://en.wikipedia.org/wiki/Vector-06C), the computer
- [Technical description of the Vector-06C, version 2](http://www.emuverse.ru/wiki/%D0%92%D0%B5%D0%BA%D1%82%D0%BE%D1%80-06%D0%A6/%D0%A2%D0%B5%D1%85%D0%BD%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%BE%D0%B5_%D0%BE%D0%BF%D0%B8%D1%81%D0%B0%D0%BD%D0%B8%D0%B5._%D0%92%D0%B5%D1%80%D1%81%D0%B8%D1%8F_2), in Russian: the screen memory from 8000H on, with 256 by 256 points in 16 colours or 512 by 256 in 4

## Samples

None recorded yet.

## Original software

- [DaDither](https://www.dadither.com/), for Windows, converts BMP, PNG, JPEG and GIF pictures and writes the files
- [Graphics programs in a catalogue for the Vector-06C](https://caglrc.cc/scalar/categories/53/), in Russian, with downloads. [«Дизайнер»](https://caglrc.cc/scalar/ware/626/) (1999), offered with its source code, has a tool that turns `.SCR` files into `.SPR` files. Whether these `.SCR` files are the ones of this page is not known

None of them was opened for this page.

## Related formats

- [Vector-06C sprite](../v/vector-06c-sprite.md), a packed format for the same computer
- [Specialist screen](../s/specialist-screen.md)

## Technical specification

The layout of `.scr` has not been published. This is the computer's screen memory.

The screen is 256 by 256 pixels in 16 colours. It takes the memory from `8000` to `FFFF` (hexadecimal), in four planes of 8,192 bytes:

| Address | Adds to the colour number |
|---|---|
| `8000` | 8 |
| `A000` | 4 |
| `C000` | 2 |
| `E000` | 1 |

A plane is 32 columns of 256 bytes, the leftmost column first. A column starts at the *bottom* of the screen. Bit 7 is the leftmost of the 8 pixels. The hardware can scroll the picture up and down, so the first byte need not be the bottom row.

A second mode has 512 by 256 pixels. There the planes are shared out between the even and the odd pixels.

The 16 colours are not in the screen memory: a program sends them to a port. A colour is one byte: bits 0 to 2 red, 3 to 5 green, 6 and 7 blue.

## Open questions and notes

- DaDither's plug-in also lists `.spr` and `.rmb` for this computer, both with a `.pals` file beside them. Nothing was found about `.rmb` and `.pals`.
- The two emulators agree on the planes and the order of the bytes.

## Sources

- Date: [Wikipedia: Vector-06C](https://en.wikipedia.org/wiki/Vector-06C)
- [vector06.cpp](https://github.com/mamedev/mame/blob/700b394169920d073f79ebe3bcd738b9b3d1570e/src/mame/ussr/vector06.cpp)
- [Vector.cpp](https://github.com/vpyk/emu80v4/blob/1e587dc838ab1fbbac5b1bbb12a8841b7e114c54/src/Vector.cpp)
