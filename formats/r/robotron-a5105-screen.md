---
id: robotron-a5105-screen
name: "Robotron A 5105 screen"
also_known_as: ["BIC A5105 picture", "RBASIC screen 5"]
kinds: ["raster"]
extensions: ["scr"]
mime_types: []
platforms: ["Robotron A 5105"]
developers: []
first_released: ">=1989"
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

# Robotron A 5105 screen

A copy of the video memory of the East German school computer Robotron A 5105, 320 × 200 pixels in 16 colours. Its BASIC, RBASIC, loads it with the command `BLOAD` in screen mode 5.

## How to recognise it

The first byte is `FD`. The next two bytes are the start address, usually `00 40`. A full screen has 16,000 words of video memory, stored as 2 bytes each.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [JKCEMU](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/help/tools/imageviewer.htm) | an emulator with a picture viewer: reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [JKCEMU help: picture viewer](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/help/tools/imageviewer.htm) and [A 5105](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/help/a5105.htm) (German): how to load the file in RBASIC
- [JKCEMU: `ImageLoader.java`](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/jkcemu/image/ImageLoader.java) and [`ImageSaver.java`](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/jkcemu/image/ImageSaver.java): reader and writer

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [KC 85 picture (PIC, PIP/PIF, HIP/HIF)](../k/kc85-picture.md): picture files of another East German computer
- [LLC2 HIRES picture](../l/llc2-hires-picture.md): another one that JKCEMU reads

## Technical specification

Numbers are low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | `FD` |
| 1 | 2 | start address in the video memory, `4000` for a full screen |
| 3 | 2 | end address |
| 5 | 2 | start address again |
| 7 | | the video memory |

An address counts words of 2 bytes. A line has 80 words, a word holds 4 pixels. With i from 0 for the left pixel to 3:

- byte 0: bit i is bit 0 of the colour, bit i + 4 is bit 1
- byte 1: bit i is bit 2 of the colour, bit i + 4 is bit 3

So the lowest bit is the left pixel. In the colour, bit 0 is blue, bit 1 green, bit 2 red and bit 3 bright. Lines run from the top; nothing is packed. The number of lines is (end - start + 80) / 80, at most 200. JKCEMU writes the end address as the last word of the picture, ends the file with a byte `1A` and fills it with zeros to a multiple of 128 bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: [JKCEMU help: A 5105](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/help/a5105.htm) (the computer was brought in in autumn 1989)
- [JKCEMU help: picture viewer](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/help/tools/imageviewer.htm)
- [JKCEMU: `ImageLoader.java`](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/jkcemu/image/ImageLoader.java)
- [`ImageSaver.java`](https://github.com/lipro-cpm4l/jkcemu/blob/27d012625d5a5e330e221221ed761faea3305cd3/src/jkcemu/image/ImageSaver.java)
