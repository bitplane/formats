---
id: airline-tycoon-gli
name: "Airline Tycoon GLI picture"
also_known_as: ["GLIB2 picture"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["Spellbound Entertainment"]
first_released: "1998"
date_basis: "sourced: the game came out in August 1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["documentation"]
---

# Airline Tycoon GLI picture

Pictures with 16 bits per pixel from the `GLI` libraries of the PC game Airline Tycoon.

## How to recognise it

There is no signature. The first number is 76. The three colour masks 63488, 2016 and 31 are in the header.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the library and shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_GLI_GLIB_IMG.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GLI_GLIB_IMG.java): the header of a picture
- [XeNTaX wiki backup, page "GRAF:Airline Tycoon"](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/XentaxWiki-20230130220202.xml): the library around the pictures, not the pictures

## Samples

From the Polish disc, folder `DATA/GLI`:

- [`ANA1.GLI`](https://archive.org/download/airline-tycoon-pl-redump/AirlineTycoon.iso/DATA%2FGLI%2FANA1.GLI) (31,949 bytes)
- [`AMSTER1.GLI`](https://archive.org/download/airline-tycoon-pl-redump/AirlineTycoon.iso/DATA%2FGLI%2FAMSTER1.GLI) (35,305 bytes)
- [`ADRESSEN.GLI`](https://archive.org/download/airline-tycoon-pl-redump/AirlineTycoon.iso/DATA%2FGLI%2FADRESSEN.GLI) (98,257 bytes)

## Original software

- [Airline Tycoon](https://archive.org/details/airline-tycoon-pl-redump), Spellbound, 1999, Windows, Polish, disc image
- [Airline Tycoon Evolution](https://archive.org/details/airline-tycoon-evolution-poland), Windows, Polish, disc image

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0 | 76, the length of the header |
| 4 | length of the pixels |
| 8 | width |
| 12 | height |
| 16 | 8 bytes, zero |
| 24 | 16, the bits per pixel |
| 28 | zero |
| 32 | 63488, the mask for red |
| 36 | 2016, the mask for green |
| 40 | 31, the mask for blue |
| 44 | not known |
| 48 | 28 bytes, zero |
| 76 | pixels, top row first |

A pixel has 5 bits of blue in the lowest bits, then 6 of green and 5 of red.

## Open questions and notes

- The reader doesn't use the masks. The names "mask" and "bits per pixel" come from their values, which fit 16-bit pixels exactly.
- A search of public code found no other reader.

## Sources

- Date: [Wikipedia, "Airline Tycoon"](https://en.wikipedia.org/wiki/Airline_Tycoon)
- [Game Extractor, `Viewer_GLI_GLIB_IMG.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GLI_GLIB_IMG.java)
- [XeNTaX wiki backup, page "GRAF:Airline Tycoon"](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/XentaxWiki-20230130220202.xml)
