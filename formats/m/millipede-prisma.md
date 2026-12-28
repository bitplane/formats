---
id: millipede-prisma
name: "Millipede Prisma picture"
also_known_as: ["Prisma 3", "CadSoft"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Acorn Archimedes", "RISC OS", "BBC Micro"]
developers: ["Millipede Electronic Graphics"]
first_released: "<=1989"
date_basis: "sourced limit: a review of October 1989 that names the format"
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

# Millipede Prisma picture

Pictures for the Prisma 3, a graphics system by Millipede Electronic Graphics for television work that was joined to a BBC Micro or an Archimedes. It was first shown in August 1987; an older system, Prisma 2, worked with the BBC Micro. CadSoft's programs used the same files.

## How to recognise it

The word `MILLIPEDE` is at offset 16. The RISC OS file type is &69A, listed under the name CadSoft.

## Versions and variants

| Version | What changed |
|---|---|
| Plain | the pixels as they are; about 432 KB |
| Packed | run length coding |

## What opens it

| Program | What it does |
|---|---|
| ChangeFSI (Acorn) | reads both kinds |
| Translator (John Kortink) | reads it, under the name CadSoft |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): the mark, the size and the two kinds
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb), Acorn Computers, 1989 to 1994 and later (BBC BASIC in its packed form): the header, the palette and the packing
- [Translator user guide](https://archive.org/download/cdrom-riscos-au-cd9/AU_CD9.iso/Art_Directory/Translators/John_Kortink/Translator/%21Translatr/Docs/Guide), John Kortink: file type and mark

## Samples

None recorded yet.

## Original software

No copy of a program for the Prisma, or of CadSoft's programs, was found at the Internet Archive or on the web.

- [Disk User no. 2](https://archive.org/details/DiskUser), 1987, page headed "The picture power of Prisma 3": what the Prisma 3 can do. Issue 1 tells who used the Prisma 2
- [Acorn's catalogue of high performance systems](https://archive.org/details/acorn-high-performance-computer-systems-app-155-issue-1-september-1988), September 1988: the Prisma-3 as a card for the Archimedes, with the maker's address

## Related formats

None known.

## Technical specification

The picture is made for an interlaced display of 768 × 574 pixels with 256 colours chosen from 2^24. Each pixel is one byte, a colour of the palette.

The layout, by ChangeFSI's source code (numbers with the low byte first):

| Offset | Size | Meaning |
|---|---|---|
| 5 | 4 × 2 | left, top, right and bottom place |
| 16 | 9 | `MILLIPEDE` |
| 26 | 1 | kind; 2 is packed |
| 512 | 256 | red parts of the palette |
| 768 | 256 | green parts |
| 1024 | 256 | blue parts |
| 1536 | | pixels, rows from the top |

Width = (right − left + 2) / 2, and the height in the same way. A packed file has pairs of bytes: a count less one, and the colour.

ChangeFSI's document sends readers to CadSoft or Millipede for more.

## Open questions and notes

- ChangeFSI's document says 768 × 576 in its list of formats and 574 lines in its details.

## Sources

- Date: [RISC User, October 1989](https://archive.org/details/eu_RiscUser_1989-10_OCR): a review of ChangeFSI, which reads "the CadSoft/Millipede Prisma format (256 colours from 2^24)"
- [Acorn User, December 1987](https://archive.org/details/AcornUser065-Dec87): when the Prisma 3 was shown, and that it runs on the Archimedes
- [Chris's Acorns: Millipede Prisma3](https://chrisacorns.computinghistory.org.uk/32bit_UpgradesH2Z/Millipede_Prisma3.html): what the system was, and its use in 1992
- [Unofficial Acorn file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes): the file type
- [Translator](https://web.archive.org/web/2005/http://web.inter.nl.net/users/J.Kortink/home/software/translator/index.htm): its list of formats
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb)
- [Translator user guide](https://archive.org/download/cdrom-riscos-au-cd9/AU_CD9.iso/Art_Directory/Translators/John_Kortink/Translator/%21Translatr/Docs/Guide)
