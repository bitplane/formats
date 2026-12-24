---
id: pico-8-cartridge-png
name: "PICO-8 cartridge PNG"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["p8.png"]
mime_types: []
platforms: []
developers: ["Lexaloffle Games"]
first_released: "2015"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# PICO-8 cartridge PNG

A game for PICO-8, an imaginary game console, saved as a picture of a cartridge. It is a normal PNG file with the game hidden in the lowest bits of its colours.

## How to recognise it

A PNG file, usually ending in `.p8.png`, 160 pixels wide.

## Versions and variants

The data holds a version number at 0x8000. The wiki linked below says the layout stayed the same through several versions.

## What opens it

| Program | What it does |
|---|---|
| Pillow | only as a PNG file; extra data may be ignored |
| ImageMagick | only as a PNG file; extra data may be ignored |
| image-rs | only as a PNG file; extra data may be ignored |
| picotool | reads and writes the game data; Python |
| PICO-8 | reads and writes; the format's own program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PICO-8 Wiki: P8PNGFileFormat](https://web.archive.org/web/20190825190413/https://pico-8.fandom.com/wiki/P8PNGFileFormat), archived
- [PICO-8 manual](https://www.lexaloffle.com/dl/docs/pico-8_manual.html)
- [picotool](https://github.com/dansanderson/picotool)

## Samples

None recorded yet.

## Original software

- [PICO-8](https://www.lexaloffle.com/pico-8.php)

## Related formats

- [PNG](../p/png.md)
- [PICO-8 cartridge (text)](../p/pico-8-cartridge-text.md)

## Technical specification

Each byte of the 32 KB cartridge is spread over one pixel: two bits in the lowest places of each of the alpha, red, green and blue values, in that order. The rest of the picture shows the cartridge and a label. The program code is compressed.

## Open questions and notes

- the label picture opens as an ordinary PNG
- the game data hidden in it is not a picture

## Sources

- Date: <https://en.wikipedia.org/wiki/PICO-8>
