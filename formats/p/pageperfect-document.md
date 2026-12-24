---
id: pageperfect-document
name: "PagePerfect document"
also_known_as: ["BWDB", "IMSI Publisher document", "Beyond Words Composer document"]
kinds: ["document, catalogue or container"]
extensions: ["doc", "sty", "tbl"]
mime_types: []
platforms: ["DOS"]
developers: ["Beyond Words"]
first_released: "1988"
date_basis: "year of a magazine article on the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["specification", "samples", "software that opens it"]
---

# PagePerfect document

Pages of a layout program for DOS with text and picture editing. The firm Beyond Words wrote it. IMSI sold it as PagePerfect and from 1989 as IMSI Publisher. In 1990 there was a Beyond Words Composer 2.0.

## How to recognise it

| Offset | Contents |
|---|---|
| 0 | ASCII `[BWDB]`, five zero bytes, `1.00` |
| 94 | ASCII `[BWDOC]`; in `.tbl` files at 54 |
| 105 | version: `2.09` for PagePerfect, `3.01` for Composer; in `.tbl` files at 65 |

`.doc` is a document, `.sty` a style sheet and `.tbl` a table of a database. Documents and style sheets look the same.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PagePerfect, IMSI Publisher, Beyond Words Composer | make and open the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Tyler Thorsted: Page Perfect](https://preservation.tylerthorsted.com/2025/08/22/page-perfect/), with the first bytes of four files

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PagePerfect and Beyond Words Composer font](../b/beyond-words-font.md)

## Technical specification

No layout was found beyond the start of the file.

## Open questions and notes

None recorded yet.

## Sources

- [Tyler Thorsted: Page Perfect](https://preservation.tylerthorsted.com/2025/08/22/page-perfect/)
