---
id: sea-graphics-viewer-data
name: "SEA data file"
also_known_as: []
kinds: ["icon or cursor", "document, catalogue or container"]
extensions: ["dat"]
mime_types: []
platforms: ["DOS"]
developers: ["Photodex"]
first_released: "<=1996"
date_basis: "sourced limit: `SEA.DAT` of 15 December 1996 in the archive of [SEA 1.3](https://archive.org/details/photodex_sea)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "documentation"]
---

# SEA data file

The file in which the picture viewer SEA for DOS keeps the arrows, fonts and other parts of its own screen.

## How to recognise it

`C4!`, a byte 0x12 and `TE2#`, by a TrID definition made from 5 files. The definition also lists names found inside: `GUIFONT`, `ABOUT.`, `ANIME.`, `ARROW.`, `LEFT.`, `RIGHT.`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| SEA by Photodex | the program itself |

## Documentation

- [TrID: `dat-sea`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dat-sea.trid.xml): the first bytes

## Samples

- `SEA.DAT` (131,335 bytes, by the name) in `SEA13.RAR` of [SEA 1.3](https://archive.org/details/photodex_sea)

## Original software

- [SEA 1.3, 1997](https://archive.org/details/photodex_sea).

## Related formats

None known.

## Technical specification

No description was found. Only the first bytes are known.

## Open questions and notes

- The definition names H. De Laat and B. Wakkee as the authors of the viewer.
- This page rests on TrID alone. Searches in public source code and in the software collections of archive.org gave no description.

## Sources

- Date: the file list of [SEA 1.3 on archive.org](https://archive.org/details/photodex_sea)
- [TrID: `dat-sea`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dat-sea.trid.xml)
