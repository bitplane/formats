---
id: irlam-scanner
name: "Irlam scanner picture"
also_known_as: ["Irlam 24-bit picture"]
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

# Irlam scanner picture

Colour pictures with 24 bits per pixel from the scanners that Irlam Instruments sold for Acorn computers.

## How to recognise it

The file starts with `Irlam 24:`, and the width and height follow as text. The maker's [YUV pictures](../i/irlam-yuv411.md) start with `IRLAM` in capitals. The RISC OS file type is &69B.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ChangeFSI (Acorn) | reads and writes it |
| Translator (John Kortink) | reads it; its guide calls it a file of the "Irlam video digitiser" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): the mark and the number of bits
- [Unofficial Acorn file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes): the file type
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb), Acorn Computers, 1989 to 1994 and later (BBC BASIC in its packed form): how it reads and writes the format
- [ChangeFSI information](https://archive.org/download/cdrom-riscos-au-cd9/AU_CD9.iso/Art_Directory/Translators/ChangeFSI/%21CHANGEFSI/FSIINFO), Acorn: the longer document, with a few lines on the format
- [Translator user guide](https://archive.org/download/cdrom-riscos-au-cd9/AU_CD9.iso/Art_Directory/Translators/John_Kortink/Translator/%21Translatr/Docs/Guide), John Kortink: file type and mark

## Samples

None recorded yet.

## Original software

- [Chris's Acorns: software](https://chrisacorns.computinghistory.org.uk/Software.html): the discs of the maker's hardware. [Colour Mobile 1.55](https://chrisacorns.computinghistory.org.uk/Software/Irlam_ColourMobile.arc) came with a scanner, [24i16 Multimedia System](https://chrisacorns.computinghistory.org.uk/Software/Irlam_24i16.zip) with a video digitiser
- [ChangeFSI](https://4corn.co.uk/archive/acornftp/riscos/releases/changefsi.arc), Acorn: can write such files

None of the programs was opened for this page.

## Related formats

- [Irlam YUV 411 picture](../i/irlam-yuv411.md): another picture format of the maker

## Technical specification

By ChangeFSI's source code, the header is one line of text that ends with a line feed:

```
Irlam 24: WIDTH HEIGHT
```

The rows follow from the top, not packed. Each row has all its red bytes first, then the green ones, then the blue ones, so it takes three times the width in bytes.

ChangeFSI's document warns that the brightness may need correcting. No resolution is stored.

## Open questions and notes

- ChangeFSI's document calls it the format of the maker's colour scanner, Translator's guide that of the maker's video digitiser. Perhaps both used it.

## Sources

- [ChangeFSI's list of formats](https://archive.org/download/cdrom-riscos-au-cd8/AU_CD8.iso/Boot/NewBoot/Utilities/310/%21ChangeFSI/FSIformats), dated 1 June 1993 on the disc: the date limit
- [Translator](https://web.archive.org/web/2005/http://web.inter.nl.net/users/J.Kortink/home/software/translator/index.htm): its list of formats
- [Chris's Acorns: Irlam ColourMobile](https://chrisacorns.computinghistory.org.uk/32bit_UpgradesH2Z/Irlam_ColourMobile.html): one of the maker's scanners, delivered with ChangeFSI
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
- [Unofficial Acorn file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes)
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb)
- [ChangeFSI information](https://archive.org/download/cdrom-riscos-au-cd9/AU_CD9.iso/Art_Directory/Translators/ChangeFSI/%21CHANGEFSI/FSIINFO)
- [Translator user guide](https://archive.org/download/cdrom-riscos-au-cd9/AU_CD9.iso/Art_Directory/Translators/John_Kortink/Translator/%21Translatr/Docs/Guide)
