---
id: hp-82240-printer
name: "HP 82240 printer data"
also_known_as: ["HP 82240A", "HP 82240B", "HP infrared printer"]
kinds: ["raster", "text or character art"]
extensions: []
mime_types: []
platforms: ["HP calculators"]
developers: ["Hewlett-Packard"]
first_released: ""
date_basis: "no source"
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

# HP 82240 printer data

What Hewlett-Packard's calculators send to the small infrared printers HP 82240A and HP 82240B: text, a few control codes, and pictures as columns of eight dots.

## How to recognise it

There is no signature. Text lines end with byte 10 or 4. A picture is byte 27, a number from 1 to 247, and that many bytes.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| HP 82240A | The older printer; one character set | tinue's notes |
| HP 82240B | A second character set (ECMA 94), chosen with two codes | Jarno Peschier's page |

## What opens it

| Program | What it does |
|---|---|
| hp82240 (tinue) | an emulator of the printer in Java |
| hp82240b (robjordan) | receives the infrared signal and prints on another printer |
| WP 34S printer emulator | shows the paper in a window |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Codes of the HP 82240B](https://web.archive.org/web/2004id_/http://www.jarno.demon.nl/ptrcodes.htm), by Jarno Peschier, archived: all control codes, the size of the line and of the buffer.
- [Notes in tinue's emulator](https://github.com/tinue/hp82240/blob/895b3eb155dc8d1c1ea570f8ceb57b8594cf7149/documentation/hp82240.md): facts measured on an HP 82240A.
- [The codes in the same emulator](https://github.com/tinue/hp82240/blob/895b3eb155dc8d1c1ea570f8ceb57b8594cf7149/src/main/java/ch/erzberger/emulation/common/Hp82240EscapeCodes.java).
- [PaperWidget.cpp of the WP 34S emulator](https://github.com/jaesharp/wp34s/blob/3de7fd861e997312b14c1ce342dc9852dc4afdd4/QtPrinterEmulator/PaperWidget.cpp): the order of the dots.
- [hp82240b](https://github.com/robjordan/hp82240b/tree/1b8eec4a4046b02a4102c517d7a9ca5c7706f2dd): a receiver for the infrared signal.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PCL raster / Printer Command Language](../p/pcl-raster-printer-command-language.md), the language of Hewlett-Packard's large printers.

## Technical specification

Byte 27 starts a control code. The next byte says what it is:

| Value | Meaning |
| --- | --- |
| 1 to 247 | that many bytes of graphics follow |
| 248 | character set Roman8 |
| 249 | character set ECMA 94 |
| 250, 251 | underline off, on |
| 252, 253 | double width off, on |
| 254 | self-test |
| 255 | reset: Roman8, normal width, no underline, empty buffer |

After it is switched on, an HP 82240B uses ECMA 94, not Roman8. Double width prints every column twice, and underline fills the bottom row. By tinue's notes both also change graphics.

**Graphics.** One byte is one column of 8 dots. The lowest bit is the top dot, and 1 is black. The next byte is the next column to the right. Graphics and text can share a line. Dots beyond the right edge are lost, while text goes on in the next line. Two lines of graphics touch each other, so a higher picture is sent as strips of 8 rows.

**Lines.** A line has 24 characters, or 12 of double width. A character takes 7 columns, with 5 × 8 dots for its shape. Bytes 10 and 4 print the line. The buffer has 200 bytes.

## Open questions and notes

- The width of a line in dots differs: 168 on Jarno Peschier's page, 166 in tinue's measurement of an HP 82240A and in the WP 34S emulator.

## Sources

- Date: no source
- [Codes of the HP 82240B](https://web.archive.org/web/2004id_/http://www.jarno.demon.nl/ptrcodes.htm)
- [Notes in tinue's emulator](https://github.com/tinue/hp82240/blob/895b3eb155dc8d1c1ea570f8ceb57b8594cf7149/documentation/hp82240.md)
- [The codes in the same emulator](https://github.com/tinue/hp82240/blob/895b3eb155dc8d1c1ea570f8ceb57b8594cf7149/src/main/java/ch/erzberger/emulation/common/Hp82240EscapeCodes.java)
- [PaperWidget.cpp of the WP 34S emulator](https://github.com/jaesharp/wp34s/blob/3de7fd861e997312b14c1ce342dc9852dc4afdd4/QtPrinterEmulator/PaperWidget.cpp)
- [hp82240b](https://github.com/robjordan/hp82240b/tree/1b8eec4a4046b02a4102c517d7a9ca5c7706f2dd)
