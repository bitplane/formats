---
id: quicksilver-document
name: "Interleaf and QuickSilver document (ILDOC)"
also_known_as: ["Interleaf document", "Interleaf ASCII Format"]
kinds: ["document, catalogue or container"]
extensions: ["ildoc", "doc", "ilboo"]
mime_types: []
platforms: ["Unix", "Windows"]
developers: ["Interleaf", "BroadVision"]
first_released: "<=1987"
date_basis: "sourced limit: [Interleaf 3.0 File Formats](https://bitsavers.org/pdf/interleaf/3.0_Sun/Interleaf_3.0_Sun_File_Formats_Feb87.pdf), February 1987, which describes version 5.2 of the text form"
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

# Interleaf and QuickSilver document (ILDOC)

Document of Interleaf, a system for technical books with text, tables and drawings. BroadVision later sold the program as QuickSilver. Documents can be saved in a form of the maker's own or as text with marks.

## How to recognise it

The text form starts with `<!`, for example `<!OPS, Version = 8.0>`. No first bytes of the other form are known.

## Versions and variants

| Ending | Content |
|---|---|
| `.ildoc` | document in QuickSilver |
| `.ilboo` | book, which holds documents, in QuickSilver |
| `.doc` | document in Interleaf 3 and 5 |

The text form has version numbers of its own: 5.2 in Interleaf 3.0, 8.7 in QuickSilver 3.5.

Interleaf 5 also keeps files beside the document. They have a comma and a digit after the name: `,1` is the backup and `,2` the last checkpoint.

## What opens it

| Program | What it does |
|---|---|
| QuickSilver | the original program |

## Documentation

- [Interleaf 3.0 File Formats](https://bitsavers.org/pdf/interleaf/3.0_Sun/Interleaf_3.0_Sun_File_Formats_Feb87.pdf), February 1987: the text form, with drawings
- [Questions and answers of comp.text.interleaf](https://groups.google.com/g/comp.text.interleaf/c/178-R3qM2-k): files beside a document
- [Help on publishing with QuickSilver](https://www.opticentre.net/faq/Interleaf-QuickSilver/): the endings `.ildoc` and `.ilboo`
- [Xmgr's writer](https://github.com/mlund/xmgr-resurrection/blob/c5162fe8ae086185d4810b027c7bcf040e263b5b/src/leaf.c): open code that writes the text form

## Samples

None recorded yet.

## Original software

[QuickSilver 2.0 to 3.8](https://archive.org/details/bv-qs) for Windows and Unix, with the notes for versions 3.5 to 3.8.

## Related formats

- [Interleaf Printerleaf document](../i/interleaf-printerleaf.md): pages ready to print
- [Interleaf image](../i/interleaf-image.md): pictures of the same program

## Technical specification

From the manual of 1987. The text form is made of declarations between `<!` and `>`. A file can declare the document, its fonts, its pages, numbered lists, classes of paragraphs and master frames. The text follows, with commands in `<` and `>`. Chapter 2 describes drawings.

## Open questions and notes

None recorded yet.

## Sources

- [Interleaf 3.0 File Formats](https://bitsavers.org/pdf/interleaf/3.0_Sun/Interleaf_3.0_Sun_File_Formats_Feb87.pdf)
- [Questions and answers of comp.text.interleaf](https://groups.google.com/g/comp.text.interleaf/c/178-R3qM2-k)
- [Help on publishing with QuickSilver](https://www.opticentre.net/faq/Interleaf-QuickSilver/)
- [Xmgr's writer](https://github.com/mlund/xmgr-resurrection/blob/c5162fe8ae086185d4810b027c7bcf040e263b5b/src/leaf.c)
