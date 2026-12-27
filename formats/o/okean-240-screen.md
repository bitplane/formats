---
id: okean-240-screen
name: "Okean-240 screen"
also_known_as: []
kinds: ["raster"]
extensions: ["oks"]
mime_types: []
platforms: ["Okean-240"]
developers: []
first_released: "1986"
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

# Okean-240 screen

Pictures for the Okean-240, a Soviet computer of the Institute of Oceanology, made for work on expeditions. The screen memory is known; whether the file has anything besides it is not.

## How to recognise it

Not known. A plain copy of the screen memory would be 16,384 bytes.

## Versions and variants

The computer has two graphics modes: 256 by 256 pixels in 4 colours, and 512 by 256 in 2 colours. Which of them the file can hold is not known.

## What opens it

| Program | What it does |
|---|---|
| [DaDither](https://www.dadither.com/) | converts pictures for this computer, Windows; its viewer plug-in lists the ending `.oks` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Okean.cpp](https://github.com/vpyk/emu80v4/blob/1e587dc838ab1fbbac5b1bbb12a8841b7e114c54/src/Okean.cpp) and [Okean.h](https://github.com/vpyk/emu80v4/blob/1e587dc838ab1fbbac5b1bbb12a8841b7e114c54/src/Okean.h), the screen and its colours in the emulator Emu80
- [okean240.cpp](https://github.com/mamedev/mame/blob/700b394169920d073f79ebe3bcd738b9b3d1570e/src/mame/ussr/okean240.cpp), the emulator MAME
- [Wikipedia (Russian): Okean-240](https://ru.wikipedia.org/wiki/%D0%9E%D0%BA%D0%B5%D0%B0%D0%BD-240), the computer

## Samples

None recorded yet.

## Original software

- [DaDither](https://www.dadither.com/), for Windows, converts BMP, PNG, JPEG and GIF pictures and writes the files. Whether an older program on the computer itself used this ending is not known

It was not opened for this page.

## Related formats

- [Lvov PK-01 screen](../l/lvov-pk-01-screen.md)
- [Specialist screen](../s/specialist-screen.md), also stored in columns

## Technical specification

The layout of `.oks` has not been published. This is the computer's screen memory.

It is 16,384 bytes long: 64 columns of 256 bytes. A column starts at the top. Bit 0 is the leftmost pixel.

- **512 by 256:** each column is 8 pixels wide.
- **256 by 256:** two columns that follow each other make one column of 8 pixels. The first gives the low bit of the colour, the second the high bit.

The hardware can scroll the picture, so the first byte need not be the top row.

One of these palettes is chosen for the whole screen; the last two columns are for the mode with 2 colours. A separate background colour can take the place of the black in palettes 0, 3, 4 and 5, and of the black in the mode with 2 colours.

| Palette | Colours 0 to 3 | 2-colour mode: 0 | 1 |
|---|---|---|---|
| 0 | black, green, blue, red | black | white |
| 1 | white, green, blue, red | black | red |
| 2 | green, blue, magenta, cyan | black | green |
| 3 | black, green, yellow, white | black | blue |
| 4 | black, green, cyan, red | black | cyan |
| 5 | black, red, blue, cyan | black | yellow |
| 6 | blue, white, cyan, red | blue | black |
| 7 | all black | black | black |

## Open questions and notes

- The colours are the first of two sets in Emu80. The other set has red, green and blue changed round, and it is not known which of them the computer had.
- MAME draws this screen without colour: it shows a pixel if either of the two bits is set. The columns and the order of the bits are the same.

## Sources

- Date: [Wikipedia (Russian): Okean-240](https://ru.wikipedia.org/wiki/%D0%9E%D0%BA%D0%B5%D0%B0%D0%BD-240)
- [Okean.cpp](https://github.com/vpyk/emu80v4/blob/1e587dc838ab1fbbac5b1bbb12a8841b7e114c54/src/Okean.cpp)
- [Okean.h](https://github.com/vpyk/emu80v4/blob/1e587dc838ab1fbbac5b1bbb12a8841b7e114c54/src/Okean.h)
- [okean240.cpp](https://github.com/mamedev/mame/blob/700b394169920d073f79ebe3bcd738b9b3d1570e/src/mame/ussr/okean240.cpp)
