---
id: archimedes-image-manager
name: "Archimedes Image Manager picture (AIM)"
also_known_as: ["Another Image Manager", "AIM for the Archimedes"]
kinds: ["raster", "scientific or geospatial"]
extensions: []
mime_types: []
platforms: ["Acorn Archimedes", "RISC OS"]
developers: ["Delft University of Technology"]
first_released: "<=1989"
date_basis: "sourced limit: between 1987, the year of the computer, and 1989, the date of a small program for AIM files"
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

# Archimedes Image Manager picture (AIM)

Square grey pictures of the image processing program AIM on Acorn's Archimedes and RISC OS computers. AIM began on the Atari ST at Delft University of Technology; its [Atari pictures](../a/atari-st-atari-image-manager.md) are made the same way. The picture has no header. The later AIM Plus puts notes about the picture in a second file.

## How to recognise it

Nothing in the file marks it. On RISC OS the file type is &004. A picture of 256 × 256 pixels has 65,536 bytes. The notes of AIM Plus have file type &010 and the name of the picture with a `+` behind it.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| AIM | file type &004: only the pixels | [file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes) |
| AIM Plus | a second file of file type &010 with more information; its layout was not found | [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats) |
| Three files | a folder with the files `RED`, `GREEN` and `BLUE`, each 256 × 256, for a colour picture | as above |

## What opens it

| Program | What it does |
|---|---|
| ChangeFSI (Acorn) | reads and writes the picture, and reads three files as one colour picture; it passes over the notes of AIM Plus |
| Translator (John Kortink) | reads pictures of 256 × 256 pixels |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): size, file types and the three files
- [Unofficial Acorn file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes): how the size follows from the length, and which value is black
- [Pineapple digitiser manual](https://chrisacorns.computinghistory.org.uk/docs/Pineapple/Pineapple_digitiser.pdf), page 6-19: how that digitiser makes an AIM file
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb), Acorn Computers, 1989 to 1994 and later (BBC BASIC in its packed form): size and row order
- [Translator user guide](https://archive.org/download/cdrom-riscos-au-cd9/AU_CD9.iso/Art_Directory/Translators/John_Kortink/Translator/%21Translatr/Docs/Guide), John Kortink: size and file type

## Samples

None recorded yet.

## Original software

- [AIM 3.00](https://archive.org/download/cdrom-riscos-br2-cd1/BikeRide2Cd1.iso/HENSA/GRAPHICS/AIM.ARC), Delft University of Technology, 1993; its [description](https://archive.org/download/cdrom-riscos-br2-cd1/BikeRide2Cd1.iso/HENSA/GRAPHICS/AIM.TXT) says that example pictures are in it
- [AIM 3.15](https://archive.org/download/cdrom-riscos-arm-club-2/ARMCLUB_CD2.iso/CONTENTS/APPS/GRAPHICS/AIM315), 1996 by the date on the disc

None of the programs was opened for this page.

## Related formats

- [Atari ST Atari Image Manager](../a/atari-st-atari-image-manager.md): the same program on the Atari ST
- [AIM grey scale](../a/aim-grey-scale.md): another name that XnView has for bare grey pictures
- [Wild Vision Hawk V9 picture](../w/wild-vision-hawk-v9.md): the colour digitiser of the same family as the Hawk V10

## Technical specification

Each pixel is one byte: 0 is black, 255 is white. The file has only the pixels. Pictures are square, so width and height are the square root of the length of the file. The top row comes first. ChangeFSI's document speaks only of 256 × 256 pixels; its source code takes every file with another length as 512 × 512.

The Pineapple digitiser writes such files too. It joins two pixels of its line of 512 into one, and takes 3/8 red, 1/2 green and 1/8 blue as the grey value.

## Open questions and notes

- The hardware digitiser Hawk V10 of Wild Vision used the same files, says ChangeFSI.

## Sources

- [AtariUpToDate: AIM](https://www.atariuptodate.de/en/3859/aim): who began the program
- [Translator](https://web.archive.org/web/2005/http://web.inter.nl.net/users/J.Kortink/home/software/translator/index.htm): its list of formats
- <https://en.wikipedia.org/wiki/Acorn_Archimedes>: year of the computer
- [List of the files on the ARM Club CD](https://archive.org/download/cdrom-riscos-arm-club-1/ARM_CLUB_CD.iso/): the program `AIMTODIG`, dated 7 September 1989, in the folder `CONTENTS/APPS/PAINT/A`
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
- [Unofficial Acorn file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes)
- [Pineapple digitiser manual](https://chrisacorns.computinghistory.org.uk/docs/Pineapple/Pineapple_digitiser.pdf)
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb)
- [Translator user guide](https://archive.org/download/cdrom-riscos-au-cd9/AU_CD9.iso/Art_Directory/Translators/John_Kortink/Translator/%21Translatr/Docs/Guide)
