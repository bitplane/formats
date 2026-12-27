---
id: lvov-pk-01-screen
name: "Lvov PK-01 screen"
also_known_as: ["Lviv PK-01 screen"]
kinds: ["raster"]
extensions: ["lvs"]
mime_types: []
platforms: ["Lvov PK-01"]
developers: []
first_released: ">=1986"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "documentation"]
---

# Lvov PK-01 screen

Pictures for the Lvov PK-01, a Soviet home computer. The screen memory is known; whether the file has anything besides it is not.

## How to recognise it

Not known. A plain copy of the screen memory would be 16,384 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [DaDither](https://www.dadither.com/) | converts pictures for this computer, Windows; its viewer plug-in lists the ending `.lvs` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [lviv_v.cpp](https://github.com/mamedev/mame/blob/700b394169920d073f79ebe3bcd738b9b3d1570e/src/mame/ussr/lviv_v.cpp), the screen in the emulator MAME
- [Lvov.cpp](https://github.com/vpyk/emu80v4/blob/1e587dc838ab1fbbac5b1bbb12a8841b7e114c54/src/Lvov.cpp), the screen in the emulator Emu80
- [Programmer's guide of the Lvov PK-01](http://www.emuverse.ru/wiki/%D0%9B%D1%8C%D0%B2%D0%BE%D0%B2/%D0%A0%D1%83%D0%BA%D0%BE%D0%B2%D0%BE%D0%B4%D1%81%D1%82%D0%B2%D0%BE_%D0%BF%D1%80%D0%BE%D0%B3%D1%80%D0%B0%D0%BC%D0%BC%D0%B8%D1%81%D1%82%D1%83), in Russian: section 1.6 explains the screen memory. One byte holds four neighbouring pixels

## Samples

None recorded yet.

## Original software

- [DaDither](https://www.dadither.com/), for Windows, converts BMP, PNG, JPEG and GIF pictures and writes the files. Whether an older program on the computer itself used this ending is not known

It was not opened for this page.

## Related formats

- [PMD 85 screen](../p/pmd-85-screen.md)
- [Okean-240 screen](../o/okean-240-screen.md)

## Technical specification

The layout of `.lvs` has not been published. This is the computer's screen memory.

The screen is 256 by 256 pixels in 4 colours. It takes 16,384 bytes: 256 rows of 64 bytes, top row first. A byte holds four pixels, from left to right:

| Pixel | High bit of the colour | Low bit of the colour |
|---|---|---|
| 0 | bit 7 | bit 3 |
| 1 | bit 6 | bit 2 |
| 2 | bit 5 | bit 1 |
| 3 | bit 4 | bit 0 |

The four colours come from a set of eight: every mix of full red, green and blue. A palette byte *p*, which the program sends to a port, chooses them. In this table *p3* is bit 3 of that byte, and so on; "=" is 1 if both bits are the same.

| Colour | Red | Green | Blue |
|---|---|---|---|
| 0 | p3 = p4 | p5 | p2 = p6 |
| 1 | p0 = p4 | p5 | not p6 |
| 2 | p4 | not p5 | p6 |
| 3 | not p4 | p1 = p5 | p6 |

The palette byte is not in the screen memory.

## Open questions and notes

- The two emulators agree on the pixels and on the colours.
- It is not known whether an `.lvs` file holds the palette byte.

## Sources

- Date: [Emuverse: Lvov PK-01](http://www.emuverse.ru/wiki/%D0%9B%D1%8C%D0%B2%D0%BE%D0%B2_%D0%9F%D0%9A-01), in Russian: made from 1986 on
- [lviv_v.cpp](https://github.com/mamedev/mame/blob/700b394169920d073f79ebe3bcd738b9b3d1570e/src/mame/ussr/lviv_v.cpp)
- [Lvov.cpp](https://github.com/vpyk/emu80v4/blob/1e587dc838ab1fbbac5b1bbb12a8841b7e114c54/src/Lvov.cpp)
