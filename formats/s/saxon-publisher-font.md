---
id: saxon-publisher-font
name: "Saxon Publisher font"
also_known_as: ["SXF"]
kinds: ["vector"]
extensions: ["sxf"]
mime_types: []
platforms: ["Amiga"]
developers: ["Saxon Industries"]
first_released: "<=1990"
date_basis: "sourced limit: the year given for the program's disks"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["reverse engineering", "samples", "date"]
---

# Saxon Publisher font

Fonts of Saxon Publisher, a page layout program for the Amiga.

## How to recognise it

By TrID's list, made from 31 files, the file starts with `PSCF FF FF FF FF`, then `ITSK 00 00 00 02 00 00 BBXI`. No file was at hand to check this.

The documents of the program are another format, `.sp`, which starts with `TPAG` and a zero byte in TrID's list.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Saxon Publisher (Amiga, closed) | the program itself |

## Documentation

No description was found.

- [TrID's definition of the font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/sxf-font.trid.xml) and [of the document](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/sp-saxon.trid.xml)
- [.info, November 1990](https://archive.org/details/info_Issue_34_1990-11.info_Publications_US): review of Saxon Publisher 1, the program only

## Samples

None recorded yet.

## Original software

- [Saxon Publisher](https://archive.org/details/Saxon_Publisher_1990_Saxon_Industries) (1990) at the Internet Archive, disk images for the Amiga

It was not opened for this page.

## Related formats

None known.

## Technical specification

The layout isn't described anywhere that was found. TrID's list gives words that stand in all its files: `PSCF`, `ITSK`, `BBXI`, `BLUE`, `CHDT`, `CSDF`, `SBDF`, `MATTO`, `SPACE` and `.NOTDEF`. The first ones look like marks of parts in the file.

## Open questions and notes

- Whether the marks are followed by lengths, as in IFF files
- Fonts to look at. The disks of the program probably have some

## Sources

- [Saxon Publisher at the Internet Archive](https://archive.org/details/Saxon_Publisher_1990_Saxon_Industries)
- [TrID's definition of the font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/sxf-font.trid.xml)
- [of the document](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/sp-saxon.trid.xml)
- [.info, November 1990: Saxon Publisher](https://archive.org/details/info_Issue_34_1990-11.info_Publications_US)
