---
id: sixel
name: "Sixel"
also_known_as: ["DEC LN03 sixel raster"]
kinds: ["raster"]
extensions: ["six", "sixel", "ln03"]
mime_types: []
platforms: []
developers: ["Digital Equipment Corporation"]
first_released: "1983"
date_basis: "sourced"
registry_ids:
  just_solve: "Sixel"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["sixel"]
opened_by: "library"
status: researched
needs: []
---

# Sixel

Sixel is a raster graphics format used by some DEC terminals and printers. It consists of control codes and data such that, when printed to the terminal, an image will be displayed.

## How to recognise it

Sixel files begin with `0x90` (DCS), or `0x1B 0x50` (Esc P).

## Versions and variants

| Device | What it accepts |
|---|---|
| LA50 and other DEC dot matrix printers | the first use |
| VT200 series, VT320 | sixels only for loading character sets |
| VT240, VT241, VT330, VT340 | whole pictures on the screen |

From Wikipedia. The number of colours depends on the device.

### DEC LN03 printer files

Netpbm's pbmtoln03 writes print files (`.ln03`) for Digital's LN03 Plus laser printer. They hold one black-and-white picture as sixel data between page-setup codes. Files from pbmtoln03 start with the bytes `1B 5B 21 70` (escape, `[!p`), and the picture itself starts later with escape, `P0;0;1q`. The program's manual page is dated 26 February 1992; the year of the printer was not found.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| wuimg | decodes the picture |
| abydosconvert | decodes the picture |
| sixel2png | separate converter |
| ImageMagick (via dexvert) | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [libsixel](http://saitoha.github.io/libsixel/)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): ppmtosixel (write-only)
- [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities) (write only)
- xterm

### DEC LN03 printer files

| Program | What it does |
|---|---|
| ImageMagick | reads, when told the type with the prefix `SIXEL:`; the printer codes before the picture hide it from the signature test. It writes plain sixel, without those codes |
| Netpbm pbmtoln03 | writes only: 1-bit pictures |

## Documentation

- [VT330/VT340 Programmer Reference Manual](http://www.vt100.net/docs/vt3xx-gp/chapter14.html)

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Sixel)
- [pbmtoln03](https://netpbm.sourceforge.net/doc/pbmtoln03.html), Netpbm manual page
- [pbmtoln03 source](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/pbm/pbmtoln03.c)
- [VT330/VT340 Programmer Reference, chapter 14](https://www.vt100.net/docs/vt3xx-gp/chapter14.html): DEC's description of sixel data, which lists the LN03 among the printers that take it

## Samples

- [dexvert samples: sixel](https://sembiance.com/fileFormatSamples/image/sixel/)

## Original software

- [pbmtoln03](https://netpbm.sourceforge.net/doc/pbmtoln03.html), part of Netpbm, open source; writes the format

## Related formats

None known.

## Technical specification

Text, made to be sent to a terminal or printer. It starts with `ESC P`, up to three numbers and the letter `q`. Each character from `?` to `~` then holds six pixels, one above the other: its code - 63 is a number of 6 bits, and the lowest bit is the top pixel. `!`, a number and a character draw that character as often as the number says, `#` picks or defines a colour, `$` goes back to the start of the line and `-` starts the next one, six pixels lower. Colours are given as RGB in percent or as hue, lightness and saturation. The data ends with `ESC \`.

### DEC LN03 printer files

From pbmtoln03, all text:

1. a printer reset and settings for units, margins and page length (escape sequences ending in `p`, `h`, `I`, `l`, `s`, `r`, `t`)
2. escape `P0;0;1q` and `"1;1`: start of the sixel data, square pixels
3. sixel rows, each character holding 6 pixels in a column, with repeats written as `!` and a count
4. escape `\`: end of the sixel data

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Sixel>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Sixel), CC0
- [dexvert: `src/format/image/sixel.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/sixel.js)
- <http://www.vt100.net/docs/vt3xx-gp/chapter14.html>
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [im: `coders/sixel.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/sixel.c)
- Date of DEC LN03 printer files: Tim Cook, 26 February 1992, [pbmtoln03](https://netpbm.sourceforge.net/doc/pbmtoln03.html)
- [pbmtoln03 source](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/pbm/pbmtoln03.c)
