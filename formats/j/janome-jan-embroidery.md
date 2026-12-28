---
id: janome-jan-embroidery
name: "Janome JAN embroidery"
also_known_as: ["JAN"]
kinds: ["vector"]
extensions: ["jan"]
mime_types: []
platforms: ["Windows"]
developers: ["Janome", "Wilcom"]
first_released: "<=2004"
date_basis: "sourced limit: a manual of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "reverse engineering"]
---

# Janome JAN embroidery

The working file of Janome Digitizer up to version 4.5, a program that Wilcom made for Janome. It holds the shapes, thread colours, kinds of filling, density and sizes of a design. Machines can't read it; the program makes [Janome JEF](../j/janome-jef-embroidery.md) files from it.

## How to recognise it

Only the ending is known.

## Versions and variants

From Digitizer MBX 5 on, the program saves [Wilcom EMB](../w/wilcom-emb-embroidery.md) files instead.

## What opens it

| Program | What it does |
|---|---|
| Janome Digitizer | reads and writes |
| [Wilcom EmbroideryStudio](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-6.htm) | reads |
| [BERNINA embroidery software](https://softwarehelp.bernina.com/en/MainHelp/PART_Basics/assets/assets-3.htm) | reads, as "Janome/Elna All-in-One" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Janome Australia: saving files for Janome machines](https://janome.com.au/saving-files-for-janome-embroidery-machines/)
- [BERNINA: design files](https://softwarehelp.bernina.com/en/MainHelp/PART_Basics/assets/assets-3.htm): puts JAN in one class with ART and EMB and says that the three can mostly be turned into each other

- [Janome Digitizer 10000 manual](https://archive.org/details/manualzilla-id-6511604) (French, 2004) and the book of Digitizer EX in [this collection](https://archive.org/details/Elna-inst-books) (2007), archive.org: how to use the programs. Both call JAN the standard format

Two searches found no layout and no open reader.

## Samples

None recorded yet.

## Original software

- Janome Digitizer up to 4.5

## Related formats

- [Wilcom EMB](../w/wilcom-emb-embroidery.md) and [Bernina ART](../b/bernina-art-embroidery.md): the design files of Wilcom's other programs
- [Wilcom templates](../w/wilcom-embroidery-templates.md): `.jmt` is the template of the same program

## Technical specification

No description of the layout was found.

## Open questions and notes

- Whether it is an OLE2 file like its two relatives.

## Sources

- Date, as a limit: [Janome Digitizer 10000 manual](https://archive.org/details/manualzilla-id-6511604), copyright 1999 to 2004
- [Janome Australia: saving files for Janome machines](https://janome.com.au/saving-files-for-janome-embroidery-machines/)
- [Wilcom: design files](https://docs.wilcom.com/embroiderystudio/28/en/OnlineHelp/Management/formats/formats-6.htm)
- [BERNINA: design files](https://softwarehelp.bernina.com/en/MainHelp/PART_Basics/assets/assets-3.htm)
- [Janome instruction books](https://archive.org/details/Elna-inst-books)
