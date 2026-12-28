---
id: epl-eltron-programming-language
name: "EPL (Eltron Programming Language)"
also_known_as: ["EPL1", "EPL2"]
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Eltron", "Zebra Technologies"]
first_released: "<=2001"
date_basis: "sourced limit: the manual of a printer that names EPL2, 2001"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "documentation", "samples"]
---

# EPL (Eltron Programming Language)

A language for label printers by Eltron, now Zebra. A label is written as lines of text commands for text, bar codes, lines and pictures.

## How to recognise it

Lines of ASCII text that start with a letter as the command. `N` clears the label and `P1` prints it. Between them stand lines such as `GG50,50,"LOGO1"`. There is no fixed start.

## Versions and variants

- **EPL1**, or Line Mode: the older language, which prints line by line. It has a manual of its own.
- **EPL2**, or Page Mode: puts the whole label together in memory before it is printed. Some printers know both.

## What opens it

| Program | What it does |
|---|---|
| Eltron and Zebra label printers | print the data |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Zebra: EPL Programming Guide](https://www.zebra.com/content/dam/support-dam/en/documentation/unrestricted/guide/software/epl2-pm-en.pdf), 14245L-003, 2013 (PDF): all the commands of EPL2
- [Undocumented Printing: EPL1](http://web.archive.org/web/2015id_/http://www.undocprint.org/formats/page_description_languages/epl1), archived: what EPL1 is

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PCX](../p/pcx.md): the format of stored pictures
- [EPCL (Eltron card printer language)](../e/epcl-card-printer-language.md): Eltron's language for card printers

## Technical specification

From Zebra's guide. A command ends with a line feed. Positions are in dots from the top left of the label.

| Command | Meaning |
|---|---|
| `GWx,y,w,h,` then data | puts a bitmap straight into the picture of the label |
| `GM"name"size` then data | stores a picture under a name |
| `GGx,y,"name"` | prints a stored picture |
| `GK"name"` | deletes a stored picture; must be sent twice |
| `GI` | prints a list of the stored pictures |

`GW`: *w* is the width in bytes (8 dots each) and *h* the height in dots. Exactly w × h bytes of plain bitmap follow, with no header and no packing.

`GM`: *size* is the size of the picture in bytes. The data is a whole PCX file with 1 bit per pixel. A name has up to 8 characters, and capitals count.

## Open questions and notes

- The guide does not say whether a 1 bit in `GW` data is black or white.

## Sources

- Date: [Eltron TLP 2722 user's manual](https://archive.org/details/manualsbase-id-386807), Zebra, 2001
- [Zebra: EPL Programming Guide](https://www.zebra.com/content/dam/support-dam/en/documentation/unrestricted/guide/software/epl2-pm-en.pdf)
- [Undocumented Printing: EPL1](http://web.archive.org/web/2015id_/http://www.undocprint.org/formats/page_description_languages/epl1)
