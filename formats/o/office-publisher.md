---
id: office-publisher
name: "The Office Publisher files"
also_known_as: ["TOP"]
kinds: ["document, catalogue or container", "font", "raster"]
extensions: ["doc", "art", "fwt", "lib"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["Print Tree", "Laser Friendly"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "documentation", "specification"]
---

# The Office Publisher files

Documents, pictures and fonts of The Office Publisher, a desktop publishing program for DOS. Only the TrID definitions were found as a source.

## How to recognise it

All files start with the byte `07`, `OP`, the byte `04` and `V1.`. The kind follows at offset 8: a byte `07` and then `DOC`, `ART`, `FONT` or `LIB`.

| Extension | Kind | Files seen by TrID |
|---|---|---|
| `.doc` | document | 25 |
| `.art` | picture | 24 |
| `.fwt` | font | 29 |
| `.lib` | library | 63 |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| The Office Publisher | the program itself; no copy was found |

## Documentation

- [TrID: The Office Publisher graphics Art](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/a/art-top-1x.trid.xml): the first bytes of a picture
- [TrID: The Office Publisher Font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fwt-top-1x.trid.xml): the first bytes of a font
- [TrID: The Office Publisher Document](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/doc-top-1x.trid.xml): the first bytes of a document
- [TrID: The Office Publisher Library](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/l/lib-top-1x.trid.xml): the first bytes of a library

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Not described in the sources opened here.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [TrID: The Office Publisher graphics Art](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/a/art-top-1x.trid.xml)
- [TrID: The Office Publisher Font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fwt-top-1x.trid.xml)
