---
id: pprint-image
name: "PPrint picture, stencil and pattern"
also_known_as: []
kinds: ["raster", "document, catalogue or container"]
extensions: ["ima", "frm", "pat", "pag", "col"]
mime_types: []
platforms: ["Amiga"]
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
needs: ["date", "documentation", "samples", "original software", "developer"]
---

# PPrint picture, stencil and pattern

Files of PPrint, a program for page layout on the Amiga.

## How to recognise it

| Extension | Start of the file | Files behind the definition |
|---|---|---|
| `.ima`, picture | `IMAGE`, 0x00 | 22 |
| `.frm`, stencil | `DFORM`, 0x00 | 7 |
| `.pat`, pattern | `DTP.PATT`, 0x00 | 3 |
| `.pag`, page | `DTPAGE`, 0x00 | 4 |
| `.col`, colour map | `COLMAP`, 0x00 | 2 |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PPrint (Amiga) | the program itself; no copy found |

## Documentation

- [TrID: `ima-pprint`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/i/ima-pprint.trid.xml): the first bytes
- [TrID: `frm-pprint`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/frm-pprint.trid.xml): the first bytes
- [TrID: `pat-pprint`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pat-pprint.trid.xml): the first bytes
- [TrID list, P](https://mark0.net/soft-trid-deflist-p.html) and [C](https://mark0.net/soft-trid-deflist-c.html): `.pag` and `.col`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

No description was found. Only the first bytes are known.

## Open questions and notes

- This page rests on TrID alone. Searches in public source code and in the software collections of archive.org gave no description.

## Sources

- Date: no source
- [TrID: `ima-pprint`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/i/ima-pprint.trid.xml)
- [TrID: `frm-pprint`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/frm-pprint.trid.xml)
- [TrID: `pat-pprint`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pat-pprint.trid.xml)
