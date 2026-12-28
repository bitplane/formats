---
id: easyprint-picturemate-border
name: "EasyPrint PictureMate borders (FD2)"
also_known_as: []
kinds: ["raster", "document, catalogue or container"]
extensions: ["fd2"]
mime_types: []
platforms: []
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
needs: ["date", "documentation", "samples", "original software", "developer", "platform"]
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
| EasyPrint | the program itself; no copy found |

## Documentation

- [TrID: `fd2`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fd2.trid.xml): the first bytes

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

No description was found. Only the first bytes are known.

## Open questions and notes

- The XML text has words such as `simple-page-master` and `page-sequence-master`, which belong to XSL Formatting Objects, a language for page layout.
- This page rests on TrID alone. Searches in public source code and in the software collections of archive.org gave no description.

## Sources

- Date: no source
- [TrID: `fd2`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fd2.trid.xml)
