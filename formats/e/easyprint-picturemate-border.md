---
id: easyprint-picturemate-border
name: "EasyPrint PictureMate borders (FD2)"
also_known_as: []
kinds: ["raster", "document, catalogue or container"]
extensions: ["fd2"]
mime_types: []
platforms: ["Windows"]
developers: []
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
needs: ["date", "documentation", "samples", "developer"]
---

# EasyPrint PictureMate borders (FD2)

Frames for photos, used by EasyPrint for PictureMate.

## How to recognise it

`EPPIF`, then the bytes 00 02 01 00 00. The name of an `.xml` file stands at 228 and the XML text itself begins at 244. By a TrID definition made from 7 files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| EasyPrint | the program itself |

## Documentation

- [TrID: `fd2`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fd2.trid.xml): the first bytes

## Samples

None recorded yet.

## Original software

- [Epson PictureMate disc of 2005](https://archive.org/details/picture-mate-2005): the item names EPSON Easy Photo Print
- [EPSON PictureMate Printer Software](https://archive.org/details/picture-mate) (2004), with Film Factory, for Windows and Mac
- [EPSON PictureMate Deluxe Viewer Edition](https://archive.org/details/epsonpicturemate_202003) (2005)

The list of the last one shows no `.fd2` file; the other two have no list that can be read. None of them was opened for this page.

## Related formats

None known.

## Technical specification

No description was found. Only the first bytes are known.

## Open questions and notes

- The XML text has words such as `simple-page-master` and `page-sequence-master`, which belong to XSL Formatting Objects, a language for page layout.
- The marks are from TrID alone. No description of the files was found.
- The maker is probably Epson: PictureMate is its printer, and the files name `schema.epson.net`

## Sources

- Date: no source
- [TrID: `fd2`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fd2.trid.xml)
