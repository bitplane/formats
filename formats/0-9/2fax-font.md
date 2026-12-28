---
id: 2fax-font
name: "2FAX font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["DOS", "Windows", "Linux"]
developers: ["Hans Harder"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification"]
---

# 2FAX font

Font file of 2FAX, a small free program that turns plain text into fax pages. It can hold several fonts.

## How to recognise it

The file starts with `2FAXFNT`. The extension is `.fnt`, which many other fonts use too.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| 2FAX | the program itself, with its source in C; version 3.05 is of 16 December 2004 |

## Documentation

- [2FAX: font layout, copy of 2017](https://web.archive.org/web/20170101163839/http://atbas.org/2fax/fonts.php): the whole format
- [2FAX, copy of 2020](https://web.archive.org/web/20200302122255/https://www.atbas.org/2fax/index.php): what the program does
- [TrID: 2FAX Font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fnt-2fax.trid.xml): the first bytes

## Samples

None recorded yet.

## Original software

- [2fax 3.05](https://web.archive.org/web/20200302122255/https://www.atbas.org/2fax/2fax305.tgz), by Hans Harder, a copy from the web archive
- [2fax for Windows](https://web.archive.org/web/20200302122255/https://www.atbas.org/2fax/2faxwin.zip), a copy from the web archive

## Related formats

- [TIFF Class F (TIFF-F)](../t/tiff-class-f.md): the pages the program writes

## Technical specification

From the page of the author. The file starts with the 7 letters and one byte with the number of fonts. For each font follow:

| Bytes | Content |
|---|---|
| 2 | size of the bitmap in bytes |
| 16 | name, such as `BGFAX_F0 16x16` |
| 1 | `F` fixed or `P` proportional width |
| 1 | `L` low or `H` high resolution |
| 1 | base line |
| 1 | thickness of the underline |
| 1 | width in pixels; the average for a proportional font |
| 1 | height in pixels |
| 1 | first character |
| 1 | last character |
| 1 for each character | widths, only in a proportional font |
| as given above | the bitmap: width in bytes, times height, times number of characters |

## Open questions and notes

- Still to find out: how fonts for high resolution differ

## Sources

- Date: no source
- [2FAX: font layout, copy of 2017](https://web.archive.org/web/20170101163839/http://atbas.org/2fax/fonts.php)
- [2FAX, copy of 2020](https://web.archive.org/web/20200302122255/https://www.atbas.org/2fax/index.php)
- [TrID: 2FAX Font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fnt-2fax.trid.xml)
