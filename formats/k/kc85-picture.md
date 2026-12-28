---
id: kc85-picture
name: "KC 85 picture (PIC, PIP/PIF, HIP/HIF)"
also_known_as: ["HIRES picture of the KC 85/4"]
kinds: ["raster"]
extensions: ["pic", "pip", "pif", "hip", "hif"]
mime_types: []
platforms: ["KC 85"]
developers: []
first_released: ">=1985"
date_basis: "sourced limit: the year the computer came out"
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

# KC 85 picture (PIC, PIP/PIF, HIP/HIF)

Full screens of the East German home computers KC 85/2 to 85/5, 320 × 256 pixels. They are program files for the computer: a header with a load address, and often a small unpacking program in front of the pixels. The later computers need two files, one for the pixels and one for the colours.

## How to recognise it

Every file starts with the 128-byte header of a KC program file. The ending tells the kind. A file with a type byte has it right after the header, a value from 0 to 7. Packed files load at address 3FFF, HIP and HIF files at 4000 (hexadecimal).

## Versions and variants

| Ending | What it holds | Source |
|---|---|---|
| `.pic` | pixels and colours of a KC 85/2 or 85/3 in one file | [JKCEMU](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/jkcemu/image/ImageLoader.java) |
| `.pip` and `.pif` | pixels and colours of a KC 85/4 or 85/5; two of 16 + 8 colours in 8 × 1 pixels | as above |
| `.hip` and `.hif` | the HIRES mode of the KC 85/4 and 85/5; every pixel has one of 4 colours | as above |

## What opens it

| Program | What it does |
|---|---|
| [JKCEMU](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/help/tools/imageviewer.htm) | an emulator with a picture viewer: reads and writes all kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [JKCEMU help: picture viewer](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/help/tools/imageviewer.htm) (German): the kinds and their endings
- [JKCEMU: `ImageLoader.java`](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/jkcemu/image/ImageLoader.java) and [`ImageSaver.java`](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/jkcemu/image/ImageSaver.java): reader and writer
- [JKCEMU: `KC85ImageUnpacker.java`](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/jkcemu/image/KC85ImageUnpacker.java): how it runs the unpacker that a file brings along
- [JKCEMU: `KC85.java`](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/jkcemu/emusys/KC85.java): the order of the screen memory and the colours

## Samples

None recorded yet.

## Original software

Which program first wrote which kind is not known. Paint programs for these computers are in one collection:

- [Robotron HC900, KC 85/2, 85/3 and 85/4, TOSEC collection of 2012](https://archive.org/details/Robotron_HC900_KC85_2_KC85_3_KC85_4_2012_04_23): Edipic 3.3 (1990, R. Kaestner and W. Schuetze), KC Plus Paint 4.0 (1991, Torsten Baumbach), Paintbox (1991, X-Soft), Painter 1.0 (1990) and Grafik Programm (1986, MF-Soft)

It was not opened for this page.

## Related formats

- [Robotron A 5105 screen](../r/robotron-a5105-screen.md): picture files of another East German computer
- [LLC2 HIRES picture](../l/llc2-hires-picture.md): another one that JKCEMU reads

## Technical specification

Numbers in the header are low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | name; JKCEMU writes zeros |
| 16 | 1 | how many of the next numbers count: 2, or 3 with a start address |
| 17 | 2 | load address |
| 19 | 2 | end address |
| 21 | 2 | start address |
| 128 | 1 | type, only in PIC, PIP and PIF |

| Type | Content | Computer |
|---|---|---|
| 0, 2 | pixels and colours, plain or packed | KC 85/2 and 85/3 |
| 1, 3 | only pixels, plain or packed | KC 85/2 and 85/3 |
| 4, 6 | only colours, plain or packed | KC 85/4 and 85/5 |
| 5, 7 | only pixels, plain or packed | KC 85/4 and 85/5 |

The plain size is 12,800 bytes for types 0 and 2, and 10,240 bytes for the others. HIP and HIF have no type; JKCEMU takes them as packed when the header has a start address.

**Packing.** A packed file brings its own unpacker, a Z80 program that is loaded and started at address 4000 and writes the picture to 8000. So the way of packing is up to the program that made the file, and JKCEMU runs this code in its emulator to read it. Its own files have an unpacker of 30 bytes and then: a byte `1B`, a value and a count, where a count of 0 means 256; any other byte stands for itself. A byte `1B` of the picture is always written as a run. Other runs start at 4 equal bytes. The end is reached when all 10,240 bytes are written.

**KC 85/4 and 85/5.** 40 columns of 8 pixels, each column 256 bytes from the top to the bottom, the left column first. The top bit is the left pixel. The colour file has the same order.

- PIP and PIF: a colour byte has the foreground in bits 3 to 6 (16 colours) and the background in bits 0 to 2 (8 darker colours). Bit 7 makes the pixels blink.
- HIP and HIF: one bit of each file makes a pixel. Both clear: black; only the pixel file: red; only the colour file: turquoise; both: white.

**KC 85/2 and 85/3.** The lines are mixed. With x as the column of 8 pixels and y as the line:

- columns 0 to 31, pixels: bits 0 to 4 are x; bits 5 and 6 are bits 2 and 3 of y; bits 7 and 8 are bits 0 and 1 of y; bits 9 to 12 are bits 4 to 7 of y.
- columns 0 to 31, colours: start at 2800, bits 0 to 4 are x, bits 5 to 10 are bits 2 to 7 of y. One colour byte serves 4 lines.
- columns 32 to 39, pixels: start at 2000, bits 0 to 2 are x, bits 3 and 4 are bits 4 and 5 of y, bits 5 and 6 are bits 2 and 3, bits 7 and 8 are bits 0 and 1, bits 9 and 10 are bits 6 and 7.
- columns 32 to 39, colours: start at 3000, bits 0 to 2 are x, bits 3 and 4 are bits 4 and 5 of y, bits 5 and 6 are bits 2 and 3, bits 7 and 8 are bits 6 and 7.

## Open questions and notes

- If the colour file is missing, JKCEMU shows black and white.
- JKCEMU stops an unpacker that takes too long.
- One search for the program that first made these files found nothing.

## Sources

- Date: [Wikipedia: KC 85](https://en.wikipedia.org/wiki/KC_85) (year of the KC 85/2; the KC 85/4 is from 1988)
- [JKCEMU help: picture viewer](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/help/tools/imageviewer.htm)
- [JKCEMU: `ImageLoader.java`](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/jkcemu/image/ImageLoader.java)
- [`ImageSaver.java`](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/jkcemu/image/ImageSaver.java)
- [JKCEMU: `KC85ImageUnpacker.java`](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/jkcemu/image/KC85ImageUnpacker.java)
- [JKCEMU: `KC85.java`](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/jkcemu/emusys/KC85.java)
