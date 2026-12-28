---
id: wild-vision-hawk-v12
name: "Wild Vision Hawk V12 picture"
also_known_as: ["Hawk V12"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["RISC OS"]
developers: ["Wild Vision"]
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
needs: ["samples", "original software"]
---

# Wild Vision Hawk V12 picture

Grey pictures of 512 × 512 pixels from the Hawk V12, a video digitiser and frame store by Wild Vision for Acorn computers. The card can hold four such pictures. It is in Acorn's catalogue of September 1988.

## How to recognise it

Nothing in the file marks it. On RISC OS the file type is &006, which other programs used too. The pixels take 262,144 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ChangeFSI (Acorn) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): size, number of greys and file type
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb), Acorn Computers, 1989 to 1994 and later (BBC BASIC in its packed form): that there is no header, and the order of the rows

## Samples

None recorded yet.

## Original software

No copy was found at the Internet Archive or on the web. In 1991 the card was sold with ArcImage 4, a program for image processing by Foster Findlay Associates.

- [RISC User, May 1991](https://archive.org/details/risc-user-vol-4-iss-06-1991-may): news about the card and ArcImage 4
- [Acorn's catalogue of high performance systems](https://archive.org/details/acorn-high-performance-computer-systems-app-155-issue-1-september-1988), September 1988: the card, "four images 512 x 512 with 256 grey levels, or 16 images 256 x 256"

## Related formats

- [Wild Vision Hawk V9 picture](../w/wild-vision-hawk-v9.md): the colour digitiser of the maker
- [Archimedes Image Manager picture (AIM)](../a/archimedes-image-manager.md): the same kind of file, used by the maker's Hawk V10

## Technical specification

512 × 512 pixels, not packed, with 256 levels of grey, so one byte per pixel; 0 is black. By ChangeFSI's source code there is no header, and the top row comes first.

## Open questions and notes

- A list of Acorn file types has &006 for three other programs and not for the Hawk.

## Sources

- [ChangeFSI's list of formats](https://archive.org/download/cdrom-riscos-au-cd8/AU_CD8.iso/Boot/NewBoot/Utilities/310/%21ChangeFSI/FSIformats), dated 1 June 1993 on the disc: the date limit
- [Acorn's catalogue of high performance systems](https://archive.org/details/acorn-high-performance-computer-systems-app-155-issue-1-september-1988), first issue, September 1988
- [RISC User, May 1991](https://archive.org/details/risc-user-vol-4-iss-06-1991-may)
- [Unofficial Acorn file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes)
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
- [ChangeFSI's source code](https://github.com/barryc-ro/RiscOS_2003/blob/b40b11be6b03270497337380ed530de532333d58/RiscOS/Sources/Apps/ChangeFSI/source/ChangeFSI%2Cffb)
