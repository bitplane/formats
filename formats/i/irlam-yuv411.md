---
id: irlam-yuv411
name: "Irlam YUV 411 picture"
also_known_as: ["Irlam Instruments YUV 411"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["RISC OS"]
developers: ["Irlam Instruments"]
first_released: "<=1993"
date_basis: "sourced limit: the date of a ChangeFSI list that has the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Irlam YUV 411 picture

Pictures of the video digitisers of Irlam Instruments for Acorn computers, with full brightness for every pixel and colour for every fourth.

## How to recognise it

The file starts with `IRLAM YUV 411`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ChangeFSI (Acorn) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): the mark and the number of bits
- [Irlam 24i16 user guide](https://chrisacorns.computinghistory.org.uk/docs/Irlam/Irlam_24i16UG.pdf): the digitiser's video types, among them YUV 4:1:1 with 20,480 bytes for 160 × 128 pixels; it doesn't describe this file
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb), Acorn Computers, 1989 to 1994 and later (BBC BASIC in its packed form): the header and the bits of a pixel
- [ChangeFSI information](https://archive.org/download/cdrom-riscos-au-cd9/AU_CD9.iso/Art_Directory/Translators/ChangeFSI/%21CHANGEFSI/FSIINFO), Acorn: calls it the maker's "colour video format"

## Samples

None recorded yet.

## Original software

- [Chris's Acorns: software](https://chrisacorns.computinghistory.org.uk/Software.html): the maker's discs [24i16 Multimedia System](https://chrisacorns.computinghistory.org.uk/Software/Irlam_24i16.zip) and [Acorn Replay DIY capture system](https://chrisacorns.computinghistory.org.uk/Software/Irlam_ReplayDIY.arc)
- [Chris's Acorns: Moving i-Mage](https://chrisacorns.computinghistory.org.uk/32bit_UpgradesH2Z/Irlam_MovingImage.html): a digitiser of the maker that takes pictures in 4:1:1

None of the programs was opened for this page.

## Related formats

- [Irlam scanner picture](../i/irlam-scanner.md): another picture format of the maker

## Technical specification

ChangeFSI's document gives 7 bits for the brightness (Y) and up to 7 bits each for the two colour differences (U and V). Four pixels in a row share one U and one V.

The layout, by ChangeFSI's source code (numbers with the low byte first):

| Offset | Size | Meaning |
|---|---|---|
| 0 | 13 | `IRLAM YUV 411` |
| 16 | 4 | width |
| 20 | 4 | height |
| 32 | 2 for each pixel | pixels, rows from the top, not packed |

A pixel is a 16-bit word:

| Bits | Holds |
|---|---|
| 0–7 | Y; 16 is black and 235 is white |
| 8–11 | not used |
| 12–13 | two bits of V |
| 14–15 | two bits of U |

The four pixels of a group together give 8 bits of U and 8 bits of V, the highest two bits in the first pixel. U and V are signed numbers.

## Open questions and notes

- Which program saved such files isn't said. The two discs under "Original software" belong to digitisers of the maker.

## Sources

- [ChangeFSI's list of formats](https://archive.org/download/cdrom-riscos-au-cd8/AU_CD8.iso/Boot/NewBoot/Utilities/310/%21ChangeFSI/FSIformats), dated 1 June 1993 on the disc: the date limit
- [Chris's Acorns: Irlam 24i16](https://chrisacorns.computinghistory.org.uk/32bit_UpgradesH2Z/Irlam_24i16.html)
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
- [Irlam 24i16 user guide](https://chrisacorns.computinghistory.org.uk/docs/Irlam/Irlam_24i16UG.pdf)
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb)
- [ChangeFSI information](https://archive.org/download/cdrom-riscos-au-cd9/AU_CD9.iso/Art_Directory/Translators/ChangeFSI/%21CHANGEFSI/FSIINFO)
