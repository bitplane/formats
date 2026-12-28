---
id: printpartner-font
name: "PrintPartner font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fon"]
mime_types: []
platforms: ["DOS"]
developers: ["Acropolis Software"]
first_released: "~1990"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["printPartnerFont"]
opened_by: "original software"
status: researched
needs: ["versions", "documentation", "specification", "reverse engineering"]
---

# PrintPartner font

Letters for PrintPartner, a printing program for DOS by Acropolis Software.

## How to recognise it

Begins with `PrintPartner Fonts v` and a version number, then a line break (TrID, from 38 files).

TrID knows another font of the same program with the same ending, from 12 files. It begins with `Gee! Fonts v`, has a full stop at offset 13 and a line break (`0D 0A`) at offset 15.

## Versions and variants

The version number is written in the file. Which ones exist was not found. PrintPartner 1.1 and 2.0 both come with fonts. Those with the same name differ in length.

## What opens it

| Program | What it does |
|---|---|
| PrintPartner (DOS) | the program itself |

This comes from the fonts that are supplied with it. No files have been opened to test it. No open reader was found.

## Documentation

None found.

## Samples

- [PrintPartner 2.0](https://archive.org/details/msdos_PP_shareware): nine `.FON` files in `PP.zip`, for example `ARTNOUV.FON` with 9,446 bytes. The supplied fonts are of April 1992
- [PrintPartner 1.1](https://archive.org/details/print-partner-v-1.1): eleven `.FON` files, one of them empty. The others are of October 1990

## Original software

- [PrintPartner 2.0](https://archive.org/details/msdos_PP_shareware) (August 1992) and [PrintPartner 1.1](https://archive.org/details/print-partner-v-1.1) (January 1991), with the manual `PP.DOC`, for DOS
- The [PrintPartner](../p/printpartner.md) page links to more copies. The program was released mainly as freeware.

## Related formats

- [PrintPartner](../p/printpartner.md)
- [PrintPartner borders](../p/printpartner-borders.md)

## Technical specification

Not known.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PrintPartner>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (PrintPartner Font)
- Samples and dates: lists of the files in [PrintPartner 2.0](https://archive.org/details/msdos_PP_shareware) and [PrintPartner 1.1](https://archive.org/details/print-partner-v-1.1)
- [dexvert's list of formats it cannot open](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/UNSUPPORTED.md)
