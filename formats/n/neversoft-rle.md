---
id: neversoft-rle
name: "Neversoft RLE image"
also_known_as: ["Neversoft BMR", "Neversoft ZLB"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["rle", "bmr", "zlb"]
mime_types: []
platforms: ["PlayStation", "Dreamcast", "Windows"]
developers: ["Neversoft"]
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
needs: ["date", "samples", "documentation"]
---

# Neversoft RLE image

Full-screen pictures of the games Neversoft made around 2000, such as Apocalypse, Spider-Man and Tony Hawk's Pro Skater. The pixels are 16-bit. RLE is the packed form, BMR the same pixels without packing or header, and ZLB one of the two inside a gzip file.

## How to recognise it

RLE starts with the eight characters `_RLE_16_`. BMR has no signature. ZLB is a gzip file. None of them stores the width, except the Dreamcast form, which has it in the BMP file inside. There the first pixel, at offset 14, is `BM`.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| RLE | Header and runs of 16-bit pixels | GIMP plug-in |
| BMR | Only the pixels | GIMP plug-in |
| ZLB | RLE or BMR in gzip | Neversoft Multitool |
| RLE on Dreamcast | The unpacked data is a BMP file with 24 bits per pixel | Neversoft Multitool |

## What opens it

| Program | What it does |
|---|---|
| RLE GIMP Plugin | opens and saves RLE and BMR, 512 pixels wide |
| Neversoft Multitool | reads RLE, BMR and ZLB, and tries several widths |
| ReverseBox | unpacks and packs the runs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RLE GIMP Plugin](https://github.com/Daniel-McCarthy/RLE-GIMP-Plugin/blob/72c1cd2957fa4a0d9a80774f744ff40341445602/src/file-rle.py), with [notes](https://github.com/Daniel-McCarthy/RLE-GIMP-Plugin/blob/72c1cd2957fa4a0d9a80774f744ff40341445602/README.md): the header, the runs, the pixels and the shifted columns.
- [RleImage.cs](https://github.com/slfx77/neversoft-multitool/blob/3be9416d57755f3caab48cfea89b5a219656d769/src/NeversoftMultitool/Core/Formats/Rle/RleImage.cs) and [ColumnUnshifter.cs](https://github.com/slfx77/neversoft-multitool/blob/3be9416d57755f3caab48cfea89b5a219656d769/src/NeversoftMultitool/Core/Formats/Rle/ColumnUnshifter.cs) of Neversoft Multitool: all forms, the list of widths, the exact shift. The repository has files for coding assistants (`AGENTS.md`, `CLAUDE.md`); no commit read is marked as written with one.
- [ReverseBox's packer and unpacker](https://github.com/bartlomiejduda/ReverseBox/blob/1eba098d20121dfad54e1f53d3cb6303903ee9cf/reversebox/compression/compression_rle_neversoft.py): the runs only.
- [Neversoft RLE in the RE wiki](https://rewiki.miraheze.org/wiki/Neversoft_RLE) (not checked: the site refuses automated readers).

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Tzar RLE image](../t/tzar-rle.md) uses the same ending for another game format.

## Technical specification

Numbers have the low byte first.

| Offset | Bytes | Meaning |
| --- | --- | --- |
| 0 | 8 | `_RLE_16_` |
| 8 | 4 | unpacked size plus 8; both readers subtract 8, but the plug-in's own writer adds 10 |
| 12 | | packed data |

The packed data is a series of 16-bit commands. The lowest 15 bits are a number of pixels, with nothing added. If the top bit is 0, that many 16-bit pixels follow. If it is 1, one pixel follows and is repeated. Runs may go on into the next row.

In a pixel the lowest 5 bits are red, the next 5 green, the next 5 blue. The readers don't use the top bit. Rows go from the top down.

**Width.** The PlayStation pictures are 512 pixels wide in the plug-in. The multitool tries 512, 640, 768, 320, 256, 384, 480 and 1024, and prefers a width that gives a height of 240, 256, 480 or 512.

**Shifted columns.** Some pictures have two columns in the wrong place. The mark is a certain blue in the last pixel of the first row: red 0, green 0, blue 144 or 208 after conversion to 8 bits. In these files the last two pixels of every row belong at its start, and they also sit one row off: a row takes its first two pixels from the row below it. At the bottom, the last two rows keep their own.

## Open questions and notes

- The multitool takes its method from an older converter by the same author ([source](https://github.com/slfx77/neversoft_bitmap_converter/tree/dbbce414152f8fa6f9bc473cda8c6f77b55a085c)), which names the GIMP plug-in as its origin. The two aren't independent.
- The plug-in's notes call the pixels ARGB1555, but its code reads red from the lowest bits.
- For BMR the multitool leaves out 8 zero bytes at the end. The plug-in doesn't write them.
- The older converter's notes say that Spider-Man on the Dreamcast packs its pictures in another way, which it couldn't read. The multitool reads them as a packed BMP.

## Sources

- Date: [Apocalypse in Wikipedia](https://en.wikipedia.org/wiki/Apocalypse_%281998_video_game%29), November 1998.
- [RLE GIMP Plugin](https://github.com/Daniel-McCarthy/RLE-GIMP-Plugin/blob/72c1cd2957fa4a0d9a80774f744ff40341445602/src/file-rle.py)
- [notes](https://github.com/Daniel-McCarthy/RLE-GIMP-Plugin/blob/72c1cd2957fa4a0d9a80774f744ff40341445602/README.md)
- [RleImage.cs](https://github.com/slfx77/neversoft-multitool/blob/3be9416d57755f3caab48cfea89b5a219656d769/src/NeversoftMultitool/Core/Formats/Rle/RleImage.cs)
- [ColumnUnshifter.cs](https://github.com/slfx77/neversoft-multitool/blob/3be9416d57755f3caab48cfea89b5a219656d769/src/NeversoftMultitool/Core/Formats/Rle/ColumnUnshifter.cs)
- [ReverseBox's packer and unpacker](https://github.com/bartlomiejduda/ReverseBox/blob/1eba098d20121dfad54e1f53d3cb6303903ee9cf/reversebox/compression/compression_rle_neversoft.py)
- [Neversoft RLE in the RE wiki](https://rewiki.miraheze.org/wiki/Neversoft_RLE)
