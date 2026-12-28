---
id: wordperfect-printer-resource-prs
name: "WordPerfect printer resource file (PRS, ALL)"
also_known_as: ["PRS", "ALL", "WordPerfect printer file"]
kinds: ["font"]
extensions: ["prs", "all"]
mime_types: []
platforms: ["DOS"]
developers: ["WordPerfect Corporation"]
first_released: "<=1991"
date_basis: "sourced limit: the toolkit manual for WordPerfect 5.1 describes it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "MIME type"]
---

# WordPerfect printer resource file (PRS, ALL)

Description of a printer for WordPerfect for DOS: its fonts with their widths and kerning, its paper forms and sheet feeders, and its character maps. An `.ALL` file holds many printers. When a printer is selected, WordPerfect takes it out of the `.ALL` and writes a `.PRS`.

## How to recognise it

| Offset | Bytes | Meaning |
|---|---|---|
| 0 | `FF 57 50 43` | the sign of WordPerfect files: FF, then `WPC` |
| 8 | `01` | the product, WordPerfect |
| 9 | `10` or `13` | the kind of file: 16 for `.PRS`, 19 for `.ALL` |

The table of kinds is in the maker's documents. TrID gives the same bytes for `.PRS`, from 4 files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| WordPerfect 5.1 | prints with them |
| PTR | WordPerfect's printer program; edits both kinds |

## Documentation

- [WordPerfect 5.1 Developer's Toolkit Manual](https://archive.org/details/wp-51-developers-toolkit) (1991): "Information Placement and Retrieval in .DRS, .PRS or .ALL files"
- [WordPerfect SDK help: document structure](https://github.com/OneWingedShark/WordPerfect/blob/f9c20527c218d327dafb520276ae8c7c0342b6c2/doc/SDK_Help/FileFormats/WPFF_DocumentStructure.htm): the table of file kinds
- [WordPerfect SDK Perfect Fit 1994](https://archive.org/details/wordperfectsdkperfectfit1994), the maker's disc for developers: `PPDEF.DOC` and `PPDEF.INC` describe the fields

## Samples

None recorded yet.

## Original software

- [WordPerfect 5.1 for DOS](https://archive.org/details/WordPerfect5.1.1989-11-06) (November 1989)
- [WordPerfect 5.1 for DOS](https://archive.org/details/word-perfect-5.1-for-dos-5.1-1990-12-3.5-720-kb-english) (December 1990)

None of them was opened for this page.

## Related formats

- [WordPerfect display resource file](../w/wordperfect-display-resource-drs.md): the same plan, for the screen
- [WordPerfect screen font](../w/wordperfect-screen-font-frs.md): the fonts of the text screen

## Technical specification

The plan is that of the [display resource file](../w/wordperfect-display-resource-drs.md).

- After the common header of 16 bytes comes a file prefix with the place and size of each area.
- Each area begins with a prefix of its own. It holds the number of entries, the length of an entry, and the places of the tables.
- One table gives the place and size of each entry. The names stand in a pool, each with its length in the first byte.
- Numbers have the low byte first.

The full list of fields is in `PPDEF.INC` and `PPDEF.DOC`, in the folder `51PCSDK` of the [PerfectFit disc of 1994](https://archive.org/details/wordperfectsdkperfectfit1994). They were not opened for this page.

## Open questions and notes

- The file describes how the printer is driven. Whether it can also hold the shapes of letters was not found.

## Sources

- [TrID definition, `prs-wp`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/prs-wp.trid.xml)
- [WordPerfect 5.1 Developer's Toolkit Manual](https://archive.org/details/wp-51-developers-toolkit)
- [WordPerfect SDK help: document structure](https://github.com/OneWingedShark/WordPerfect/blob/f9c20527c218d327dafb520276ae8c7c0342b6c2/doc/SDK_Help/FileFormats/WPFF_DocumentStructure.htm)
- [WordPerfect SDK Perfect Fit 1994](https://archive.org/details/wordperfectsdkperfectfit1994)
