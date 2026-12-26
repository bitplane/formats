---
id: envision-publisher
name: "EnVision Publisher document"
also_known_as: ["EVP", "EVT"]
kinds: ["document, catalogue or container"]
extensions: ["evp", "evt"]
mime_types: []
platforms: ["DOS"]
developers: ["Software Vision Corporation"]
first_released: "~1992"
date_basis: "estimate from the first version found"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# EnVision Publisher document

Pages of EnVision Publisher, a page layout program for DOS: adverts, brochures, calendars, letters and the like. `.evt` is a template and has the same form.

## How to recognise it

The text `EnVision Publisher DTP document file.` at the start, followed by the byte `1A`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| EnVision Publisher (DOS, closed) | the program itself |

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/e/evp.trid.xml)

## Samples

- Two documents and 18 templates in `EVP.zip` of [EnVision Publisher Plus version 2](https://archive.org/details/envision-publisher-plus-version-2)

## Original software

- [EnVision Publisher Plus version 2](https://archive.org/details/envision-publisher-plus-version-2) at the Internet Archive, as disk images and as a ZIP file
- [EnVision Publisher 1.54](https://archive.org/details/tsl-7977-7978) (1993)
- [EnVision Publisher 1.01](https://archive.org/details/transend-reader-disk-envision-publisher), a shareware disk
- [EnVision Publisher](https://archive.org/details/20240828-090207) (1992), sold by Micro Star

The programs were not run for this page.

## Related formats

- [EnVision Publisher font](../e/envision-publisher-font.md)
- [PCX](../p/pcx.md): pictures on the pages. The document has only their file names

## Technical specification

Only the beginning was looked at, in the files of version 2. After the text come the names of the paragraph styles, such as `Body text`, `xdHeadline`, `xdCaption` and `xdSubhead 1`. The names of pictures stand in the file as text too.

## Open questions and notes

- Everything after the styles
- Whether version 1 writes the same form

## Sources

- Date: [EnVision Publisher](https://archive.org/details/20240828-090207), a copy of 1992 at the Internet Archive
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/e/evp.trid.xml)
