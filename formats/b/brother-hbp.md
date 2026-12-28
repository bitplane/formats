---
id: brother-hbp
name: "Brother HBP printer raster"
also_known_as: ["Brother host-based raster", "Brother packed raster mode 1030"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Brother"]
first_released: ""
date_basis: "no source"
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

# Brother HBP printer raster

Print data of Brother's cheaper laser printers, which leave the drawing of the page to the computer. The page is a black and white picture. Each row is stored as its difference from the row above.

## How to recognise it

A job for the HL-720 has `@PJL ENTER LANGUAGE = HBP` at the start. Newer printers get `@PJL ENTER LANGUAGE = PCL`, and then the command `ESC *b1030m`, which no plain [PCL](../p/pcl-raster-printer-command-language.md) file has.

## Versions and variants

| Kind | Printers |
|---|---|
| HBP | HL-720, HL-730 and the MFC-6550MC |
| PCL with packing 1030 | many later models |

The rows are packed in the same way in both.

## What opens it

| Program | What it does |
|---|---|
| [brdecode](https://github.com/pdewacht/brlaser/blob/2a49e3287c70c254e7e3ac9dabe9d6a07218c3fa/src/brdecode.cc), part of brlaser | turns the second kind into PBM pictures, one for each page |
| [Ghostscript](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevhl7x.c) | writes the first kind (devices `hl7x0`) |
| [brlaser](https://github.com/pdewacht/brlaser/blob/2a49e3287c70c254e7e3ac9dabe9d6a07218c3fa/src/job.cc) | a driver for CUPS; writes the second kind |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [gdevhl7x.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevhl7x.c): driver by Pierre-Olivier Gaillard, who had documentation from Brother
- [line.cc](https://github.com/pdewacht/brlaser/blob/2a49e3287c70c254e7e3ac9dabe9d6a07218c3fa/src/line.cc), [block.h](https://github.com/pdewacht/brlaser/blob/2a49e3287c70c254e7e3ac9dabe9d6a07218c3fa/src/block.h) and [job.cc](https://github.com/pdewacht/brlaser/blob/2a49e3287c70c254e7e3ac9dabe9d6a07218c3fa/src/job.cc): the driver brlaser by Peter De Wachter

## Samples

None recorded yet.

## Original software

- [Driver disk of the HL-1020](https://archive.org/details/hl-1020_disk1_kryoflux) (June 1998), for Windows 3.1 and 95

## Related formats

- [PCL raster / Printer Command Language](../p/pcl-raster-printer-command-language.md): the language around the second kind; its packing 3 works on the same idea

## Technical specification

From the two drivers.

**HBP.** After the PJL lines:

| Bytes | Meaning |
|---|---|
| `@L` + 1 byte | resolution: 00 = 600 dpi, 05 = 300 dpi, 0A (hex) = 150 dpi |
| `@G` + 3 bytes | a block of rows; the 3 bytes give its size, high byte first |
| `@G 00 00 01 FF` | the empty block that ends the page |
| `@F` | form feed |
| `@N@N@N@N@X` | end of the job |

**PCL kind.** `ESC *b1030m` begins the picture. Blocks follow, each with its size in digits, the letter `w`, a zero byte, a byte with the number of rows, and the rows. The size counts these 2 bytes too. brlaser puts at most 64 rows and about 16,350 bytes in a block. It writes `1030M` and a form feed after the last one. The first row of each block is coded without the row above it.

**A row** starts with one byte: FF (hex) for an empty row, or the number of edits, at most 254. An edit begins with a code byte:

| Bits | Meaning |
|---|---|
| `0ooooccc` | skip *o* bytes, then *c* + 1 new bytes follow |
| `1ooccccc` | skip *o* bytes, then write the next byte *c* + 2 times |

When a field has its largest value, more bytes follow and are added to it: first those for the skip, then those for the count. Each FF adds 255 and the first smaller byte ends the number. The new bytes come after that. Skipped bytes keep the value from the row above. Each skip starts where the edit before it ended. No edits at all means the same row again. The highest bit is the left dot, and 1 is black.

## Open questions and notes

- Ghostscript's author saw faint stripes on an MFC-6550MC and took a doubtful point of this packing as the reason.
- [Undocumented Printing](http://web.archive.org/web/2015id_/http://www.undocprint.org/formats/page_description_languages) also lists a Brother language "XL2HB". It is another one.

## Sources

- Date: no source
- [gdevhl7x.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevhl7x.c)
- [line.cc](https://github.com/pdewacht/brlaser/blob/2a49e3287c70c254e7e3ac9dabe9d6a07218c3fa/src/line.cc)
- [block.h](https://github.com/pdewacht/brlaser/blob/2a49e3287c70c254e7e3ac9dabe9d6a07218c3fa/src/block.h)
- [job.cc](https://github.com/pdewacht/brlaser/blob/2a49e3287c70c254e7e3ac9dabe9d6a07218c3fa/src/job.cc)
- [brdecode.cc](https://github.com/pdewacht/brlaser/blob/2a49e3287c70c254e7e3ac9dabe9d6a07218c3fa/src/brdecode.cc)
