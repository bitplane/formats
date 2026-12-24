---
id: millipede-prisma
name: "Millipede Prisma picture"
also_known_as: ["Prisma 3", "CadSoft"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Acorn Archimedes", "RISC OS", "BBC Micro"]
developers: ["Millipede Electronic Graphics"]
first_released: "<=1992"
date_basis: "sourced limit: the graphics card was in use then"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "original software", "specification"]
---

# Millipede Prisma picture

Pictures for the Prisma 3, a graphics system by Millipede Electronic Graphics for television work that was joined to a BBC Micro or an Archimedes. CadSoft's programs used the same files.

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

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The picture is made for an interlaced display of 768 × 574 pixels with 256 colours chosen from 2^24. Each pixel is one byte, a colour of the palette. 768 × 576 bytes are exactly the 432 KB that the document gives for a plain file.

The palette's place, the header apart from the mark and the codes of the packed kind were not found. The document sends readers to CadSoft or Millipede for them.

## Open questions and notes

- ChangeFSI's document says 768 × 576 in its list of formats and 574 lines in its details.

## Sources

- [Chris's Acorns: Millipede Prisma3](https://chrisacorns.computinghistory.org.uk/32bit_UpgradesH2Z/Millipede_Prisma3.html): what the system was, and its use in 1992
- [Unofficial Acorn file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes): the file type
- [Translator](https://web.archive.org/web/2005/http://web.inter.nl.net/users/J.Kortink/home/software/translator/index.htm): its list of formats
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
