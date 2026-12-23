---
id: sixel
name: "Sixel"
also_known_as: []
kinds: ["raster"]
extensions: ["six", "sixel"]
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
needs: ["original software"]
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

## Documentation

- [VT330/VT340 Programmer Reference Manual](http://www.vt100.net/docs/vt3xx-gp/chapter14.html)

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Sixel)

## Samples

- [dexvert samples: sixel](https://sembiance.com/fileFormatSamples/image/sixel/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Text, made to be sent to a terminal or printer. It starts with `ESC P`, up to three numbers and the letter `q`. Each character from `?` to `~` then holds six pixels, one above the other. `!` and a number repeat a character, `#` picks or defines a colour, `$` goes back to the start of the line and `-` starts the next one. Colours are given as RGB in percent or as hue, lightness and saturation. The data ends with `ESC \`.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Sixel>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Sixel), CC0
- [dexvert: `src/format/image/sixel.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/sixel.js)
- <http://www.vt100.net/docs/vt3xx-gp/chapter14.html>
