---
id: proartisan-compressed
name: "ProArtisan compressed picture"
also_known_as: ["Pro-Artisan compressed screen", "XarcPic"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Acorn Archimedes", "RISC OS"]
developers: ["Clares Micro Supplies"]
first_released: "<=1988"
date_basis: "sourced limit: the date of an update for the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# ProArtisan compressed picture

Packed screen pictures of ProArtisan, a paint program by Clares for Acorn's RISC OS computers. The picture is a screen of 640 × 256 pixels with 256 colours.

## How to recognise it

On RISC OS the file type is &DE2, named `ProArt` or `XarcPic`. No mark inside the file is described.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ChangeFSI (Acorn) | reads it |
| Translator (John Kortink) | uses the file type for it, says the file type list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): size, colours and file type
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb), Acorn Computers, 1989 to 1994 and later (BBC BASIC in its packed form): the packing

## Samples

None recorded yet.

## Original software

- [ProArtisan 2](https://archive.org/download/riscworld-vol-4/RISCWORLD_VOL4.iso/HTML/ISSUE6/PROART/INDEX.HTM), Clares, 1993 or later: the full program with its manual, on the disc of RISCWORLD volume 4, issue 6
- [ProArtisan 2 manual](https://archive.org/details/clares-pro-artisan-2-advanced-painting-image-processing-manual-1993), Clares, 1993: scan

None of the programs was opened for this page.

## Related formats

- [Watford Video Digitiser picture](../w/watford-digitiser.md): another packed picture that ChangeFSI reads
- [Acorn Sprite](../a/acorn-sprite.md): the usual picture format of RISC OS

## Technical specification

The picture is a screen of mode 15: 640 × 256 pixels, one byte per pixel with the fixed 256 colours of the Archimedes. ChangeFSI's document calls the data "mildly" compressed and names Clares as its source.

The layout, by ChangeFSI's source code (numbers with the low byte first):

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | length of the list of colours |
| 4 | 4 | how the run lengths are kept, 0 or 1 |
| 8 | | list of colours, one byte for each run |
| after it | | run lengths |

With kind 1 each run length is one byte. With kind 0 a byte holds two run lengths of 4 bits, the upper half first; if the whole byte is 0, the next byte is one longer run. Runs go on from one row to the next. The top row comes first.

## Open questions and notes

- The museum's page gives 1987 for the program. The review in RISCWORLD says that Artisan, its smaller forerunner, came in 1987 and ProArtisan "less than a year later".
- ProArtisan 2 of 1993 is linked because no copy of the first ProArtisan was found. Its manual doesn't mention this format in the chapters that were read; the compressed files it speaks of are sprites.

## Sources

- [List of the files in the Penultimate RISC OS Archive](https://archive.org/download/riscos-penultimate-archive/The_Penultimate_RISC_OS_Archive.7z/): update files for ProArtisan, dated October to December 1988, among the discs of RISC OS 2 (`Support/Clares/ProArt`)
- [RISCWORLD volume 5, issue 1: ProArtisan 24](https://archive.org/download/riscworld-vol-5/RISCWORLD_VOL5.iso/HTML/ISSUE1/PROART24/INDEX.HTM): the history of the program
- [Centre for Computing History: Pro-Artisan](https://www.computinghistory.org.uk/det/74828/Pro-Artisan/): the maker, and the year 1987
- [Unofficial Acorn file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes)
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb)
