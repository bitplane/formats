---
id: specialist-screen
name: "Specialist screen"
also_known_as: ["Specialist MX screen"]
kinds: ["raster"]
extensions: ["sps"]
mime_types: []
platforms: ["Specialist"]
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

# Specialist screen

Pictures for the Specialist, a Soviet home computer that readers of the magazine *Modelist-Konstruktor* could build for themselves from 1987. The screen memory is known; the layout of the file is not.

## How to recognise it

Not known. The pixels of one screen take 12,288 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [DaDither](https://www.dadither.com/) | converts pictures for this computer, Windows; its viewer plug-in lists the ending `.sps` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [special_v.cpp](https://github.com/mamedev/mame/blob/700b394169920d073f79ebe3bcd738b9b3d1570e/src/mame/ussr/special_v.cpp), the screens of the Specialist family in the emulator MAME
- [Specialist.cpp](https://github.com/vpyk/emu80v4/blob/1e587dc838ab1fbbac5b1bbb12a8841b7e114c54/src/Specialist.cpp) and [Specialist.h](https://github.com/vpyk/emu80v4/blob/1e587dc838ab1fbbac5b1bbb12a8841b7e114c54/src/Specialist.h), the same in the emulator Emu80
- [Wikipedia: Specialist (computer)](https://en.wikipedia.org/wiki/Specialist_(computer)), the computer
- [Technical information on the Specialist](http://www.emuverse.ru/wiki/%D0%A1%D0%BF%D0%B5%D1%86%D0%B8%D0%B0%D0%BB%D0%B8%D1%81%D1%82/%D0%A2%D0%B5%D1%85%D0%BD%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B0%D1%8F_%D0%B8%D0%BD%D1%84%D0%BE%D1%80%D0%BC%D0%B0%D1%86%D0%B8%D1%8F), in Russian: 384 by 256 points, stored in columns from address 9000H, with the highest bit at the left

## Samples

None recorded yet.

## Original software

- [DaDither](https://www.dadither.com/), for Windows, converts BMP, PNG, JPEG and GIF pictures and writes the files. Whether an older program on the computer itself used this ending is not known

It was not opened for this page.

## Related formats

- [Okean-240 screen](../o/okean-240-screen.md), also stored in columns
- [Vector-06C screen](../v/vector-06c-screen.md)

## Technical specification

The layout of `.sps` has not been published. This is the computer's screen memory.

The screen is 384 by 256 pixels. It takes 12,288 bytes: 48 columns of 256 bytes, the leftmost column first. A column starts at the top. Bit 7 is the leftmost of the 8 pixels.

Later machines have a second memory of the same size and order, with one colour byte for each byte of pixels:

| Kind | Colour of pixels that are 1 | Colour of pixels that are 0 |
|---|---|---|
| Black and white | white | black |
| 4 colours | bits 7 and 6: white, red, green, blue | black |
| 8 colours | bit 7, 6 and 4: see below | black |
| Specialist MX, 16 colours | bits 4 to 7 | bits 0 to 3 |

In the mode with 8 colours, bit 7 is 1 if red is off, bit 6 if green is off, and bit 4 if blue is off.

The 16 colours are: 0 black, 1 blue, 2 green, 3 cyan, 4 red, 5 magenta, 6 yellow or brown, 7 light grey; 8 to 15 are the bright ones in the same order, with dark grey for 8.

## Open questions and notes

- The two emulators agree on the pixels and on the MX colour byte. The 4 and 8 colours were read in Emu80 only. For colour 6, MAME has brown and Emu80 has dark yellow.
- It is not known whether and where an `.sps` file holds the colour bytes.

## Sources

- Date: [Wikipedia: Specialist (computer)](https://en.wikipedia.org/wiki/Specialist_(computer))
- [special_v.cpp](https://github.com/mamedev/mame/blob/700b394169920d073f79ebe3bcd738b9b3d1570e/src/mame/ussr/special_v.cpp)
- [Specialist.cpp](https://github.com/vpyk/emu80v4/blob/1e587dc838ab1fbbac5b1bbb12a8841b7e114c54/src/Specialist.cpp)
- [Specialist.h](https://github.com/vpyk/emu80v4/blob/1e587dc838ab1fbbac5b1bbb12a8841b7e114c54/src/Specialist.h)
