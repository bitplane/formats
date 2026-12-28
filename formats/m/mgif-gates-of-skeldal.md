---
id: mgif-gates-of-skeldal
name: "MGIF video (Gates of Skeldal)"
also_known_as: ["MGIF", "Brány Skeldalu video"]
kinds: ["animation"]
extensions: ["mgf"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Napoleon Games"]
first_released: "<=1998"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# MGIF video (Gates of Skeldal)

The videos of the Czech role-playing game Gates of Skeldal (Brány Skeldalu, 1998). A frame is packed with LZW, and holds either the whole picture or the parts that change.

## How to recognise it

The file starts with the letters `MGIF97`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the file into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/mgif.rs`

## Samples

None recorded yet.

## Original software

- [Brány Skeldalu](https://archive.org/details/czlevel124cd) (Napoleon Games): on the discs of the Czech magazine Level, March 2005
- [Brány Skeldalu, installer](https://archive.org/details/score300dvd): `plne_hry/brany_skeldalu_setup.exe` on the disc of the Czech magazine Score, February 2019
- [Brány Skeldalu, installer of 2017](https://archive.org/details/score284dvd): `Skeldal/brany_skeldalu_setup.exe` on the disc of Score, October 2017

None of them was opened for this page.

## Related formats

- [Atari ST GEMView MGF](../a/atari-st-gemview-mgf.md) and [Malie GF bitmap](../m/malie-gf-bitmap.md): other formats with the ending `.mgf`

## Technical specification

Numbers have the low byte first. After the 6 letters come 3 unknown bytes, then the number of blocks (4 bytes, at offset 9). The blocks begin at offset 0x253. What lies between isn't known.

A block has the number of its parts (1 byte), the length of what follows (3 bytes) and the parts. A part has its kind (1 byte), its length (3 bytes) and the data:

| Kind | Meaning |
|---|---|
| 1 | a whole picture |
| 2 | changes to the last picture |
| 3 | palette from colour 0 on: 2 bytes for a colour, with 5 bits each for red (highest), green and blue |
| 4 | sound: 8 bits without a sign, two channels, 22,050 samples a second |

Other kinds are skipped. Pictures have 320 × 180 pixels, and the reader shows 15 a second.

**Packing** of kinds 1 and 2: LZW with the lowest bit of a byte first. Clear code 256, end code 257, first free code 258. Codes start with 9 bits and grow to 13 at most, one code earlier than in a GIF file: codes of 10 bits are used as soon as the next free code is 511, not 512. The bytes that come out are differences: each is added to the byte before it (modulo 256). This sum starts at 0 and starts again at each clear code.

**Whole picture:** one byte for each pixel, top row first.

**Changes:** 4 bytes give the size of the first part, which holds the commands. The second part holds the pixels. A command is a byte:

- 0x00 to 0xBF: go right by twice this number of pixels. The next byte is a number n (0 means 256), and 2 × n new pixels follow in the second part.
- 0xC0 to 0xFF: go down by the lower 6 bits + 1 rows, to the left edge.

The commands end when the last row has been passed.

## Open questions and notes

- The colours of the pixels are looked up in the palette when they are drawn. If the palette changes later, pixels already drawn keep their colour.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: <https://en.wikipedia.org/wiki/Br%C3%A1ny_Skeldalu>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
