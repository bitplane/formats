---
id: av-vo-pic
name: "AV_VO picture (.pic)"
also_known_as: []
kinds: ["raster"]
extensions: ["pic"]
mime_types: []
platforms: ["DOS"]
developers: []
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
needs: ["date", "samples", "original software"]
---

# AV_VO picture (.pic)

Screen pictures of 320 × 200 pixels with 256 colours that some demonstration programs for PCs with VGA graphics used. The program behind them was not found; the name of this page is the mark at the start of the file.

## How to recognise it

The file starts with `AV_VO`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ChangeFSI](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb) (Acorn), a program for RISC OS whose source is public | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): the mark and the size. Its author writes that he never saw a description
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb), Acorn Computers, 1989 to 1994 and later (BBC BASIC in its packed form): the layout
- [ChangeFSI, text on the formats](https://archive.org/download/cdrom-riscos-au-cd9/AU_CD9.iso/Art_Directory/Translators/ChangeFSI/%21CHANGEFSI/FSIINFO): calls it "an unknown PC .PIC format" that is used for some VGA demos

## Samples

None recorded yet.

## Original software

Not found. The program is not known, so there was no name to look for.

## Related formats

None known.

## Technical specification

The layout, by ChangeFSI's source code. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 5 | `AV_VO` |
| 5 | 87 | not read by ChangeFSI |
| 92 | 768 | palette: 256 times red, green and blue, from 0 to 255 |
| 860 | 18 | not read by ChangeFSI |
| 878 | 2 | height |
| 880 | 2 | width |
| 882 | 14 | not read by ChangeFSI |
| 896 | width × height | pixels, one byte each and not packed, from the top row down |

ChangeFSI's text says that the pictures have 320 × 200 pixels.

## Open questions and notes

- No other reader was found. Code search is no help here, since it takes the mark apart into two common words.

## Sources

- Date: no source
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb)
- [ChangeFSI, text on the formats](https://archive.org/download/cdrom-riscos-au-cd9/AU_CD9.iso/Art_Directory/Translators/ChangeFSI/%21CHANGEFSI/FSIINFO)
