---
id: wordperfect-display-resource-drs
name: "WordPerfect display resource file (DRS)"
also_known_as: ["WP.DRS", "DrawPerfect font file", "driver resource file"]
kinds: ["font"]
extensions: ["drs"]
mime_types: []
platforms: ["DOS"]
developers: ["WordPerfect Corporation"]
first_released: "<=1991"
date_basis: "sourced limit: the toolkit manual for WordPerfect 5.1, driver section dated November 1991, describes it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# WordPerfect display resource file (DRS)

The file of graphic fonts of WordPerfect 5.1 and DrawPerfect 1.1 for DOS, normally named `WP.DRS`. DrawPerfect draws the text of its pictures with these fonts. WordPerfect takes a character from here when the printer lacks it but can print graphics. The maker describes the plan of the file, which is the same as that of WordPerfect's printer files `.PRS` and `.ALL`.

## How to recognise it

| Offset | Bytes | Meaning |
|---|---|---|
| 0 | `FF 57 50 43` | the sign of WordPerfect files: FF, then `WPC` |
| 8 | `01` | the product, WordPerfect |
| 9 | `14` | the kind of file, 20: display resource file |

The table of kinds is in the maker's documents. TrID gives the same bytes, from 4 files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| WordPerfect 5.1 | reads the fonts |
| DrawPerfect 1.1 | reads the fonts |
| PTR | WordPerfect's printer program; started as `PTR WP.DRS`, it shows the fonts with their sizes and widths |

## Documentation

- [WordPerfect 5.1 Developer's Toolkit Manual](https://archive.org/details/wp-51-developers-toolkit) (1991): the common header, "Information Placement and Retrieval in .DRS, .PRS or .ALL files", and the use of the fonts in the DrawPerfect section
- [WordPerfect SDK help: document structure](https://github.com/OneWingedShark/WordPerfect/blob/f9c20527c218d327dafb520276ae8c7c0342b6c2/doc/SDK_Help/FileFormats/WPFF_DocumentStructure.htm): the table of file kinds
- [WordPerfect SDK Perfect Fit 1994](https://archive.org/details/wordperfectsdkperfectfit1994), the maker's disc for developers: `PPDEF.DOC` and `PPDEF.INC` describe the fields

## Samples

None recorded yet.

## Original software

- [WordPerfect 5.1 for DOS](https://archive.org/details/WordPerfect5.1.1989-11-06) (November 1989)
- [WordPerfect 5.1 for DOS](https://archive.org/details/word-perfect-5.1-for-dos-5.1-1990-12-3.5-720-kb-english) (December 1990)
- [DrawPerfect 1.1 for DOS](https://winworldpc.com/product/drawperfect) (1990)

None of them was opened for this page.

## Related formats

- [WordPerfect Graphics](../w/wordperfect-graphics.md): the pictures that are drawn with these fonts

## Technical specification

The [toolkit manual](https://archive.org/details/wp-51-developers-toolkit) explains the plan with a worked example.

- After the common header of 16 bytes comes a file prefix with the place and size of each area.
- Each area begins with a prefix of its own. It holds the number of entries, the length of an entry, and the places of the tables.
- One table gives the place and size of each entry. The names stand in a pool, each with its length in the first byte.
- Numbers have the low byte first.

The full list of fields is not printed there. The manual says that it is in `PPDEF.INC` and `PPDEF.DOC` on the toolkit's diskette. Both files are on the [PerfectFit disc of 1994](https://archive.org/details/wordperfectsdkperfectfit1994), in the folder `51PCSDK`. They were not opened for this page.

## Open questions and notes

- How the shapes of the letters are stored was not found. `PPDEF.DOC` may say it.

## Sources

- [TrID definitions, letter D](https://mark0.net/soft-trid-deflist-d.html)
- [WordPerfect 5.1 Developer's Toolkit Manual](https://archive.org/details/wp-51-developers-toolkit)
- [WordPerfect SDK help: document structure](https://github.com/OneWingedShark/WordPerfect/blob/f9c20527c218d327dafb520276ae8c7c0342b6c2/doc/SDK_Help/FileFormats/WPFF_DocumentStructure.htm)
- [WordPerfect SDK Perfect Fit 1994](https://archive.org/details/wordperfectsdkperfectfit1994), list of contents
