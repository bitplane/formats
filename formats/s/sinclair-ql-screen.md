---
id: sinclair-ql-screen
name: "Sinclair QL screen"
also_known_as: ["Eye-Q screen"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Sinclair QL"]
developers: ["Sinclair Research"]
first_released: "1984"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: "Sinclair QL screen"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Sinclair QL screen

The Sinclair QL screen format was used on the Sinclair QL computer, released in the 1980s.

## How to recognise it

No signature. A full screen is 32,768 bytes long.

## Versions and variants

| Mode | Size | Colours |
|---|---|---|
| 4 | 512x256 | 4: black, red, green, white |
| 8 | 256x256 | 8, and flashing |

**Other sizes**: later screens and emulators have more pixels, and their copies are just as bare. Dilwyn Jones lists 512x384, 640x350, 640x480, 768x280, 768x384, 768x576, 800x600, 1024x512 and 1024x768 for mode 4. A line normally takes the width divided by 4 in bytes.

**Eye-Q**, a drawing program sold by Digital Precision, saves full screens in the same way. It has two more kinds of file. Its compressed screens are not described anywhere we looked. A saved part of the screen keeps its size and place in the QL's own file header, not in the file: width, height, x and y as four words from offset 6 of that header. A copy on another system loses them.

## What opens it

| Program | What it does |
|---|---|
| Sinclair QL SCR viewer | reads both modes in a web browser and saves PNG; it guesses the mode |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

- [convert-image](https://soulsphere.org/hacks/ql/scripts/convert-image): a Python script that saves PNG

## Documentation

- [Notes on the layout](https://github.com/javguerra/sinclair-ql-scr-viewer), in the viewer's README
- [graphics.txt, in graphics.zip](https://www.sinclairql.net/djw/docs/formats/graphics.zip): QL screens, Eye-Q files and the files of other QL programs, by Dilwyn Jones

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [QL Image Processor compressed picture](../q/ql-image-processor.md): packed QL screens
- [QL Page Designer page](../q/ql-page-designer.md): pages with the same pixels
- [SMSQ/E sprite](../s/smsqe-sprite.md): pointers and icons

## Technical specification

A copy of the screen memory, top line first. In mode 4, two bytes hold eight pixels: first the green bits, then the red bits. Green and red together give white. In mode 8, two bytes hold four pixels. The first byte has green and flash bits in turn, the second red and blue. The leftmost pixel is in the highest bits: green before flash, red before blue. Nothing in the file says which mode it is.

What the ArchiveTeam wiki says:

### Link

- [Python script to convert images from this format to PNG](https://soulsphere.org/hacks/ql/scripts/convert-image)
- [Sinclair QL info](https://soulsphere.org/hacks/ql/)

## Open questions and notes

In mode 8, a set flash bit does not make its own pixel flash: it turns flashing on or off from that point to the end of the line.

## Sources

- Date: <https://en.wikipedia.org/wiki/Sinclair_QL>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Sinclair_QL_screen), CC0
- <https://github.com/javguerra/sinclair-ql-scr-viewer>
- <https://soulsphere.org/hacks/ql/scripts/convert-image>
- [graphics.txt, in graphics.zip](https://www.sinclairql.net/djw/docs/formats/graphics.zip)
