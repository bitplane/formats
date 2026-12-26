---
id: avery-label-design
name: "Avery Label Pro and DesignPro"
also_known_as: ["LPD", "ZDP", "ZDL"]
kinds: ["document, catalogue or container"]
extensions: ["lpd", "lvd", "zdp", "zdl", "avery", "cmdx"]
mime_types: []
platforms: ["DOS", "Windows", "Classic Mac OS"]
developers: ["Avery Dennison"]
first_released: "<=1991"
date_basis: "sourced limit: a review of Label Pro of May 1991"
registry_ids:
  just_solve: "Avery Labels"
  pronom: ["fmt/1329 fmt/1330 fmt/1331"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["specification", "software that opens it"]
---

# Avery Label Pro and DesignPro

Labels and cards made with the programs that Avery offers for its label sheets. Label Pro came in the early 1990s, DesignPro in the late 1990s, and Avery Design & Print after them.

## How to recognise it

| Ending | Program | Form |
|---|---|---|
| `.lpd` | Label Pro 2.0 to 3.0 | begins with hex `CC AA 03 02` |
| `.lvd` | Label Pro | not seen; only lists of file endings name it |
| `.zdp` | DesignPro 3.5 to 4.0 | Microsoft Compound File |
| `.zdl` | DesignPro 5.0 | Microsoft Compound File. The six samples opened from the disc of 2005 were ZIP archives, each with one file inside, which is the Compound File |
| `.avery` | Avery Design & Print | not looked at |

Mac files of Label Pro have type `MLPd` and creator `MLP*`. All their data are in the resource fork.

## Versions and variants

Avery's British website says that the first version of DesignPro came in 2001 with the ending `.zdp`, that this became `.zdl` in 2005, and that the Mac version uses `.cmdx`. The layout of `.cmdx` was not found.

## What opens it

| Program | What it does |
|---|---|
| Label Pro, DesignPro, Avery Design & Print | each makes and opens its own files |

This comes from the tool's own source, documentation or format list. No files have been opened in these programs to test it.

## Documentation

- [ArchiveTeam wiki: Avery Labels](http://fileformats.archiveteam.org/wiki/Avery_Labels)
- [TrID's list for L](https://mark0.net/soft-trid-deflist-l.html) and [for Z](https://mark0.net/soft-trid-deflist-z.html)
- [Avery: retired software](https://www.avery.co.uk/software/retired-avery-software), on the endings of DesignPro
- [LabelPro, a review in COMPUTE!, May 1991](https://www.atarimagazines.com/compute/issue129/125_LabelPro.php): the program came in a version for dot-matrix printers and one for laser printers
- [Avery DesignPro 2000 User Guide](https://archive.org/details/manualzilla-id-5831718)

## Samples

- 36 `.zdp` files in the folder `English/Samples` of [DesignPro 4.0, Identification Labels](https://archive.org/details/avery-design-pro-4-identification-labels-special-edition). Twelve were looked at: all begin with the bytes of a Compound File
- 606 `.zdl` files in the folder `Samples` of [DesignPro 5](https://archive.org/details/avery-design-pro-5). Both kinds can be fetched one by one from the disc images

## Original software

- [Label Pro 3.0](https://archive.org/details/LABELPRO) (disc of April 1997) for Windows 3.1, 95 and NT. Its `readme.wri` was read. There is a [later disc of 1999](https://archive.org/details/avery-label-pro-3.0-for-windows-3.0-1999-04-english-cd)
- [DesignPro 2000](https://archive.org/details/dp-2000-can-full) (2000)
- DesignPro 4.0, Identification Labels: [disc of April 2002](https://archive.org/details/dp-id-v-1), [another copy](https://archive.org/details/avery-design-pro-4-identification-labels-special-edition)
- [DesignPro Media Edition 1.5](https://archive.org/details/dpme-1.5) (2003)
- DesignPro 5: [disc in eight languages](https://archive.org/details/designpro5) (2004), [disc of 2005](https://archive.org/details/avery-design-pro-5)

All run on Windows. None of the programs was run for this page.

## Related formats

None known.

## Technical specification

No layout was found. TrID's samples of `.zdp` have a stream named `Contents`.

## Open questions and notes

None recorded yet.

## Sources

- Date: [LabelPro, a review in COMPUTE!, issue 129](https://www.atarimagazines.com/compute/issue129/125_LabelPro.php)
- [ArchiveTeam wiki: Avery Labels](http://fileformats.archiveteam.org/wiki/Avery_Labels)
- [TrID's list for L](https://mark0.net/soft-trid-deflist-l.html)
- [for Z](https://mark0.net/soft-trid-deflist-z.html)
- [Avery: retired software](https://www.avery.co.uk/software/retired-avery-software)
- [`readme.wri` of Label Pro 3.0](https://archive.org/download/LABELPRO/LABELPRO.iso/readme.wri)
- Lists of the files on the discs of [DesignPro 4.0](https://archive.org/download/avery-design-pro-4-identification-labels-special-edition/Avery%20DesignPro%20Software.iso/) and [DesignPro 5](https://archive.org/download/avery-design-pro-5/AveryDesignPro5.iso/), and the samples named above
