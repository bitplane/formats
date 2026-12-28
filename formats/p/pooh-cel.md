---
id: pooh-cel
name: "CEL picture (Ready for Math with Pooh)"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["cel", "pal"]
mime_types: []
platforms: ["Windows"]
developers: ["Disney Interactive"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the files on the disc of Ready for Math with Pooh"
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

# CEL picture (Ready for Math with Pooh)

Pictures of the games Ready for Math with Pooh and Ready to Read with Pooh: 8-bit pixels packed by rows, in a file of named blocks. The palette is a file of its own with the same signature.

## How to recognise it

The file starts with `CEL ` and its length, high byte first. `INFO` follows at offset 8. In a palette file `PAL ` is there instead.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures with a palette from the same archive |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_POD_PODFILE_2_CEL_CEL.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_POD_PODFILE_2_CEL_CEL.java): the blocks, the packing and the palette

## Samples

- On the disc `PoohRFM.iso` of [Ready for Math with Pooh](https://archive.org/details/poohrfm1999), in `CDAssets`: archives with the ending `.pod` from July 1997, the kind that Game Extractor opens to show such pictures, for example `BUGS/BC.pod`

## Original software

- [Ready for Math with Pooh](https://archive.org/details/poohrfm1999), Windows, 1999, image of the CD
- [Ready for Math with Pooh](https://archive.org/details/ReadyForMathWithPooh), Windows
- [Ready to Read with Pooh](https://archive.org/details/ready-to-read-with-pooh), Windows, 1997, image of the CD
- [Ready to Read with Pooh](https://archive.org/details/E9210), Windows 95 and Classic Mac OS, image of the CD
- [Ready to Read with Pooh](https://archive.org/details/WinnieThePoohReadyToReadWithPooh1999), 1999
- [Ready to Read with Pooh](https://archive.org/details/poohrtr1999), 1999

## Related formats

- [Animator PIC/CEL](../a/animator-pic-cel.md), [Diablo CEL graphics](../d/diablo-cel.md), [KiSS CEL](../k/kiss-cel.md), [Lumena CEL](../l/lumena-cel.md): other formats with this ending

## Technical specification

Numbers have the high byte first, 4 bytes each. A block starts with 4 letters and a length that counts these 8 bytes.

| Block | Holds |
|---|---|
| `CEL ` | the whole file |
| `INFO` | 36 bytes long; the width is at offset 36 of the file and the height at 40 |
| `BLTM` | not in every file; not known |
| `LINZ` | the number of rows, then the place of each row, counted from the start of the pixels in `DATA` |
| `DATA` | the packed rows |

**Packing.** A byte that isn't 0 is a number of pixels, and the next byte is their colour. After a 0 the next byte is a number of plain pixels that follow. 0 and 0 end the row early. The numbers are used as they are.

**Palette file:** `CEL `, the length, `PAL `, the length of the block, the number of colours, then 4 bytes for each colour: its place in the palette, red, green and blue.

## Open questions and notes

- A search of public code found no other reader.
- Between two rows there are often 2 bytes that the reader steps over. They may be the 0 and 0 at the end of a full row.

## Sources

- Date, maker: [Ready for Math with Pooh at archive.org](https://archive.org/details/poohrfm1999), with the dates in the file list of `PoohRFM.iso`
- [Game Extractor, `Viewer_POD_PODFILE_2_CEL_CEL.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_POD_PODFILE_2_CEL_CEL.java)
