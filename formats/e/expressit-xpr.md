---
id: expressit-xpr
name: "exPressIT and CD LabelMaker design (XPR, GDS)"
also_known_as: ["XPR", "GDS", "exPressIt label", "Memorex CD LabelMaker design"]
kinds: ["document, catalogue or container"]
extensions: ["xpr", "gds"]
mime_types: []
platforms: ["Windows"]
developers: ["RMT"]
first_released: "<=1998"
date_basis: "sourced limit: dates of the sample designs on the disc of CD LabelMaker 4.6"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "second reader"]
---

# exPressIT and CD LabelMaker design (XPR, GDS)

Designs for the labels and paper inserts of CDs, floppy, Zip and Jaz disks, MiniDiscs, audio and video tapes. The program is exPressIT by RMT, which Memorex sold as CD LabelMaker.

## How to recognise it

An `.xpr` file starts with `TPF0`, then a byte 12 (hexadecimal) and the name `TDocumentContainer`. `TPF0` is the mark of objects saved by a program written in Delphi; other programs have it too, so look for the name as well. Seen in three samples.

A `.gds` file starts with the bytes 36 00 00 00 78 01 (hexadecimal): the length of the first block, then packed data. Seen in two samples. The GDSII files of chip design have the same ending and are something else.

## Versions and variants

| Program | Ending of its designs |
|---|---|
| CD LabelMaker 4.6 (1999) | `.xpr` |
| CD LabelMaker 5, which is exPressit 5.1 (2001) | `.gds`, the same kind of objects in packed blocks |
| exPressit SE 2.1 (2003) | `.exp`, [a different format](expressit-exp.md) |

exPressit 4.3 (2006) has no designs of any of these endings on its disc.

## What opens it

| Program | What it does |
|---|---|
| exPressIT, sold as CD LabelMaker 4.6 (RMT, Memorex; Windows) | makes, prints and saves the designs as `.xpr` |
| CD LabelMaker 5 (RMT, Memorex; Windows) | the same as `.gds` |

## Documentation

- [Manual of CD LabelMaker 4.6](https://archive.org/download/CD_Labelmaker_Memorex_Clip_Art_Images_version_4.6_Memtek_Products_Inc._1999/CD%20Labelmaker%20%28Memorex%29%28Clip%20Art%20Images%29%28version%204.6%29%28Memtek%20Products%2C%20Inc.%29%281999%29.iso/CD%20LabelMaker%2FMANUAL%2FENGLISH%2FMANUAL.PDF), English, on the disc: what a design can hold. It doesn't describe the file.
- [Help of CD LabelMaker 5](https://archive.org/download/memorex-cd-dvd-label-maker-system/Memorex%20CD%20%26%20DVD%20LabelMaker%20System.iso/IMAGE%2FHelp%2FEnglish%2FCD%20LabelMaker%205%20Help.pdf)

## Samples

42 designs in the folder `CD LabelMaker/Sample Designs` of [the disc of version 4.6](https://archive.org/details/CD_Labelmaker_Memorex_Clip_Art_Images_version_4.6_Memtek_Products_Inc._1999), from October and November 1998. Three small ones, whose first bytes were looked at:

- [ACKEYBRD.XPR](https://archive.org/download/CD_Labelmaker_Memorex_Clip_Art_Images_version_4.6_Memtek_Products_Inc._1999/CD%20Labelmaker%20%28Memorex%29%28Clip%20Art%20Images%29%28version%204.6%29%28Memtek%20Products%2C%20Inc.%29%281999%29.iso/CD%20LabelMaker%2FSample%20Designs%2FACKEYBRD.XPR), 45,754 bytes, audio cassette
- [MDVICTR.XPR](https://archive.org/download/CD_Labelmaker_Memorex_Clip_Art_Images_version_4.6_Memtek_Products_Inc._1999/CD%20Labelmaker%20%28Memorex%29%28Clip%20Art%20Images%29%28version%204.6%29%28Memtek%20Products%2C%20Inc.%29%281999%29.iso/CD%20LabelMaker%2FSample%20Designs%2FMDVICTR.XPR), 79,266 bytes, MiniDisc
- [FDRIBBNS.XPR](https://archive.org/download/CD_Labelmaker_Memorex_Clip_Art_Images_version_4.6_Memtek_Products_Inc._1999/CD%20Labelmaker%20%28Memorex%29%28Clip%20Art%20Images%29%28version%204.6%29%28Memtek%20Products%2C%20Inc.%29%281999%29.iso/CD%20LabelMaker%2FSample%20Designs%2FFDRIBBNS.XPR), 233,899 bytes, floppy disk
20 `.gds` designs in the folder `Sample Designs` of [the disc of version 5](https://archive.org/details/memorex-cd-dvd-label-maker-system), from April to July 2001. Two whose blocks were looked at:

- [Dual Format JCI USQ.gds](https://archive.org/download/memorex-cd-dvd-label-maker-system/Memorex%20CD%20%26%20DVD%20LabelMaker%20System.iso/Sample%20Designs%2FUS%20Letter%2FDual%20Format%20JCI%20USQ.gds), 91,794 bytes, jewel case insert
- [CD A4.gds](https://archive.org/download/memorex-cd-dvd-label-maker-system/Memorex%20CD%20%26%20DVD%20LabelMaker%20System.iso/Sample%20Designs%2FA4%2FCD%20A4.gds), 141,723 bytes, CD label

## Original software

- [Memorex CD LabelMaker 4.6](https://archive.org/details/CD_Labelmaker_Memorex_Clip_Art_Images_version_4.6_Memtek_Products_Inc._1999), 1999: the program, manuals in five languages and the samples
- [Memorex CD LabelMaker 5](https://archive.org/details/memorex-cd-dvd-label-maker-system), 2001: saves `.gds`; [second copy](https://archive.org/details/Nova_MemorexLabelMaker5_USA)
- [Memorex exPressit SE 2.1](https://archive.org/details/memorex-expressit-se-2.1), 2003: with `.exp` samples
- [Memorex exPressit Label Design Studio 4.3](https://archive.org/details/exPressit), 2006

None of them was opened for this page.

## Related formats

- [exPressit SE design](expressit-exp.md), from the later program

## Technical specification

**XPR.** A tree of named objects and properties, as Delphi writes it. The start of the samples holds the name of the file with its old folder (`FileName`), `ViewMargin`, and `CurrentDocument` with a `TDocument` whose `PaperName` is `A4` and whose `PageOrientation` is `Portrait` or `Landscape`. The rest was not looked at.

**GDS.** A row of blocks. Each is a length of 4 bytes, lowest byte first, and then that many bytes packed with zlib. Unpacked, a block is a tree of Delphi objects as in `.xpr`:

| Block | Object | What it holds |
|---|---|---|
| 1 | `TVersion` | version 5.1 and the text `xpr` |
| 2 | `TDocumentContainerInfo` | a small preview as BMP |
| 3 | `TDocumentContainer` | the design, with paper, label shape and the objects on it |

## Open questions and notes

- Lists of file endings give `.ecd` for a "LabelMaker" of Memorex. No such file is on the discs above, and the manual and the help don't name it.

## Sources

- [Manual of CD LabelMaker 4.6](https://archive.org/download/CD_Labelmaker_Memorex_Clip_Art_Images_version_4.6_Memtek_Products_Inc._1999/CD%20Labelmaker%20%28Memorex%29%28Clip%20Art%20Images%29%28version%204.6%29%28Memtek%20Products%2C%20Inc.%29%281999%29.iso/CD%20LabelMaker%2FMANUAL%2FENGLISH%2FMANUAL.PDF)
- [Help of CD LabelMaker 5](https://archive.org/download/memorex-cd-dvd-label-maker-system/Memorex%20CD%20%26%20DVD%20LabelMaker%20System.iso/IMAGE%2FHelp%2FEnglish%2FCD%20LabelMaker%205%20Help.pdf)
