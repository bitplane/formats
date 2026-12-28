---
id: home-video-producer-font
name: "Home Video Producer font"
also_known_as: ["FNT"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["DOS"]
developers: ["Epyx"]
first_released: "<=1988"
date_basis: "sourced limit: the copyright year in the manual"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering"]
---

# Home Video Producer font

Fonts of Home Video Producer, a program by Epyx that makes titles for home films.

## How to recognise it

By TrID's list the file starts with 01 02 00 00. At offset 12 stands 01, and at offset 14 the bytes 20 5F, sixteen zero bytes and 1D 01.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Home Video Producer (DOS, closed) | writes titles with them |

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fnt-hvp.trid.xml), from 13 files
- [Manual of the program](https://archive.org/details/HomeVideoProducerInstructionManual): names of the fonts and how to use them

## Samples

None recorded yet.

## Original software

- [Home Video Producer](https://archive.org/details/HomeVideoProducerEpyx1988) (1988) at the Internet Archive

It was not opened for this page.

## Related formats

None known.

## Technical specification

Only the first bytes are known. 20 and 5F at offset 14 could be the first letter, the blank, and the number of letters, 95. That is a guess.

By the manual the number in the name of a font is part of it: `Liza24`, `Lanai9`, `Lana26`, `Lois20`, `Barda26`, `Sophia26`. Some fonts can have any colour. Others look best in white or yellow on black.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Home Video Producer](https://archive.org/details/HomeVideoProducerEpyx1988), dated 1988
- [Manual of the program](https://archive.org/details/HomeVideoProducerInstructionManual)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fnt-hvp.trid.xml)
