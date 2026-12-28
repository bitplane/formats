---
id: pageperfect-document
name: "PagePerfect document"
also_known_as: ["BWDB", "IMSI Publisher document", "Beyond Words Composer document"]
kinds: ["document, catalogue or container"]
extensions: ["doc", "sty", "tbl"]
mime_types: []
platforms: ["DOS"]
developers: ["Beyond Words", "IMSI"]
first_released: "<=1987"
date_basis: "sourced limit: the date in the program's reference guide"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "samples", "software that opens it"]
---

# PagePerfect document

Pages of a layout program for DOS with text and picture editing. The firm Beyond Words wrote it. IMSI sold it as PagePerfect. The name became IMSI Publisher on 1 October 1988, because the makers of WordPerfect had objected to the old one. Later there was a Beyond Words Composer 2.0.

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
- [Manuals of PagePerfect](https://archive.org/details/imsi-page-perfect-reference-guides-imsi-1987) (IMSI, 1987 and 1988): reference guide, tutorial, installation, an addendum, and a guide for the picture program that came with it
- [Manual of IMSI Publisher](https://archive.org/details/imsi-publisher-user-manual-imsi-1992) (IMSI, 1992)

The manuals explain the use of the program, not the layout of the files.

## Samples

None recorded yet.

## Original software

- [PagePerfect 1.0 and 1.5](https://winworldpc.com/product/page-perfect) (1988 and 1989) for DOS
- [Beyond Words Composer 2.00, Personal Edition](https://winworldpc.com/product/beyond-words-composer/200) (1991) for DOS

None of them was opened for this page.

## Related formats

- [PagePerfect and Beyond Words Composer font](../b/beyond-words-font.md)

## Technical specification

No layout was found beyond the start of the file.

## Open questions and notes

None recorded yet.

## Sources

- The new name: [a filing of IMSI](https://archive.org/details/micro_IA41159608_0390) with the American stock market authority
- Dates and names of files: [the manuals of PagePerfect](https://archive.org/details/imsi-page-perfect-reference-guides-imsi-1987). The reference guide has the date August 1987
- Versions: WinWorld on [PagePerfect](https://winworldpc.com/product/page-perfect) and [Composer](https://winworldpc.com/product/beyond-words-composer/200)
- [Tyler Thorsted: Page Perfect](https://preservation.tylerthorsted.com/2025/08/22/page-perfect/)
