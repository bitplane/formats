---
id: tic-80-cartridge
name: "TIC-80 cartridge"
also_known_as: ["TIC"]
kinds: ["document, catalogue or container", "game graphics, sprite or bitmap font"]
extensions: ["tic", "png"]
mime_types: []
platforms: ["TIC-80"]
developers: ["Vadim Grigoruk"]
first_released: "<=2017"
date_basis: "sourced limit: the year of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "the maker's own program, which is open"
status: researched
needs: ["samples"]
---

# TIC-80 cartridge

A whole small game for TIC-80, an imagined home computer that runs as a program on others. The file holds the code and the music, and also the tiles, the sprites, the palette and a cover picture.

## How to recognise it

There is no signature. The file is a row of chunks from the first byte on. A cartridge can also be hidden in a PNG picture of itself; then it begins like any PNG.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [TIC-80](https://github.com/nesbox/TIC-80) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TIC-80 wiki, .tic file format](https://github.com/nesbox/TIC-80/wiki/.tic-File-Format), by the maker
- [TIC-80, `cart.c`](https://github.com/nesbox/TIC-80/blob/3f80fb39cdb07e1d4d71ec631edae0b6dc94dd21/src/cart.c): the reader; [`tools.h`](https://github.com/nesbox/TIC-80/blob/3f80fb39cdb07e1d4d71ec631edae0b6dc94dd21/src/tools.h): order of the pixels; [`png.c`](https://github.com/nesbox/TIC-80/blob/3f80fb39cdb07e1d4d71ec631edae0b6dc94dd21/src/ext/png.c): cartridges in PNG

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Each chunk has 4 bytes in front:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | lowest 5 bits: kind; highest 3 bits: bank, 0 to 7 |
| 1 | 2 | size of the data, low byte first. For code and binary code 0 means 65536 |
| 3 | 1 | 0 |

Zeros at the end of the data are left out when saving, so a reader has to fill up short chunks with zeros. Chunks with graphics:

| Kind | Full size | Meaning |
|---|---|---|
| 1 | 8192 | tiles for the background, numbers 0 to 255 |
| 2 | 8192 | sprites, numbers 256 to 511 |
| 3 | | old cover: a GIF picture of 240 × 136, up to version 0.90 |
| 4 | 32640 | map of 240 × 136 tile numbers, one byte each |
| 12 | 96 | palette: 16 colours for the picture, then 16 for the layer above it; red, green, blue, one byte each |
| 17 | 0 | use the standard palette and wave forms |
| 18 | 16320 | screen of 240 × 136; the one of bank 0 is the cover |

The other kinds are 5 code, 6 flags of the sprites, 9 sounds, 10 wave forms, 14 and 15 music, 19 binary code, 20 the language. Kinds 13 and 16 are old forms of music and code.

A pixel has 4 bits, the low half of a byte first. The screen runs row by row from the top. A tile has 8 × 8 pixels in 32 bytes, row by row.

If there is neither a palette nor a chunk 17 for bank 0, the palette is DB16, an older set of 16 colours, whose values are in `cart.c` like those of the standard palette.

**In a PNG picture** the cartridge is packed with zlib. It is in a chunk with the name `caRt`. If that is missing, it is hidden in the lowest bits of the pixels, taken as red, green, blue and opacity of each pixel in turn. The first 8 bytes of pixels have 4 bits each, lowest first: together a byte b and the size of the packed data (3 bytes, low byte first). From then on each byte of the pixels gives its lowest b bits.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/TIC-80>
- [TIC-80 wiki, .tic file format](https://github.com/nesbox/TIC-80/wiki/.tic-File-Format)
- [TIC-80, `cart.c`](https://github.com/nesbox/TIC-80/blob/3f80fb39cdb07e1d4d71ec631edae0b6dc94dd21/src/cart.c)
- [`tools.h`](https://github.com/nesbox/TIC-80/blob/3f80fb39cdb07e1d4d71ec631edae0b6dc94dd21/src/tools.h)
- [`png.c`](https://github.com/nesbox/TIC-80/blob/3f80fb39cdb07e1d4d71ec631edae0b6dc94dd21/src/ext/png.c)
