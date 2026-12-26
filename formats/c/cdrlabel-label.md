---
id: cdrlabel-label
name: "cdrLabel label"
also_known_as: ["CLB"]
kinds: ["document, catalogue or container"]
extensions: ["clb"]
mime_types: []
platforms: ["Windows"]
developers: ["Earle F. Philhower, III"]
first_released: "<=1998"
date_basis: "sourced limit: version 2.0, 12 January 1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering"]
---

# cdrLabel label

Labels and inserts for the cases of CDs, made with cdrLabel for Windows. A label shows the contents of the disc, text and pictures.

## How to recognise it

Only the ending is known.

## Versions and variants

The program knows single labels and booklets. Besides the labels it writes a small template. This is a hidden text file in the first folder of the disc with a name like `cdrLabel.?LT`, normally smaller than 5 KB. It holds the form, the fonts and colours, the pictures and texts, and which folders are shown.

## What opens it

| Program | What it does |
|---|---|
| cdrLabel (Windows) | the program itself |

The program was not run for this page.

## Documentation

No description of the label file was found. The ending comes from lists of file endings, not from the maker.

- [Package of version 4.1](https://archive.org/details/cdrlabel): its help file describes the template and says that labels are saved with File, Save

## Samples

None recorded yet.

## Original software

- [cdrLabel 4.1](https://archive.org/details/cdrlabel) (7 July 1998) for Windows. Only the help file was opened for this page
- [The same version](https://archive.org/details/cdrlab-41) from another source
- cdrLabel 2.0 (12 January 1998), listed as `cdrlab20.zip` in [the list of the CICA disc](http://cd.textfiles.com/cica32/disk1/00GLOBAL.TXT)

## Related formats

None known.

## Technical specification

The bytes aren't described anywhere that was found.

## Open questions and notes

- Save a label with version 4.1 and see whether it is a text file like the template

## Sources

- The date: [list of the CICA disc](http://cd.textfiles.com/cica32/disk1/00GLOBAL.TXT)
- [Package of version 4.1](https://archive.org/details/cdrlabel)
