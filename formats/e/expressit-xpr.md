---
id: expressit-xpr
name: "exPressIT and CD LabelMaker design (XPR)"
also_known_as: ["XPR", "exPressIt label", "Memorex CD LabelMaker design"]
kinds: ["document, catalogue or container"]
extensions: ["xpr"]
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

# exPressIT and CD LabelMaker design (XPR)

Designs for the labels and paper inserts of CDs, floppy, Zip and Jaz disks, MiniDiscs, audio and video tapes. The program is exPressIT by RMT, which Memorex sold as CD LabelMaker.

## How to recognise it

The file starts with `TPF0`, then a byte 12 (hexadecimal) and the name `TDocumentContainer`. `TPF0` is the mark of objects saved by a program written in Delphi; other programs have it too, so look for the name as well. Seen in three samples.

## Versions and variants

| Program | Ending of its designs |
|---|---|
| CD LabelMaker 4.6 (1999) | `.xpr` |
| CD LabelMaker 5 (2001) | `.gds`, the only one that its help names |
| exPressit SE 2.1 (2003) | `.exp`, on six sample designs |

Whether the later two are related to `.xpr` inside was not checked. exPressit 4.3 (2006) has no designs of any of these endings on its disc.

## What opens it

| Program | What it does |
|---|---|
| exPressIT, sold as CD LabelMaker 4.6 (RMT, Memorex; Windows) | makes, prints and saves the designs |

## Documentation

- [Manual of CD LabelMaker 4.6](https://archive.org/download/CD_Labelmaker_Memorex_Clip_Art_Images_version_4.6_Memtek_Products_Inc._1999/CD%20Labelmaker%20%28Memorex%29%28Clip%20Art%20Images%29%28version%204.6%29%28Memtek%20Products%2C%20Inc.%29%281999%29.iso/CD%20LabelMaker%2FMANUAL%2FENGLISH%2FMANUAL.PDF), English, on the disc: what a design can hold. It doesn't describe the file.
- [Help of CD LabelMaker 5](https://archive.org/download/memorex-cd-dvd-label-maker-system/Memorex%20CD%20%26%20DVD%20LabelMaker%20System.iso/IMAGE%2FHelp%2FEnglish%2FCD%20LabelMaker%205%20Help.pdf)

## Samples

42 designs in the folder `CD LabelMaker/Sample Designs` of [the disc of version 4.6](https://archive.org/details/CD_Labelmaker_Memorex_Clip_Art_Images_version_4.6_Memtek_Products_Inc._1999), from October and November 1998. Three small ones, whose first bytes were looked at:

- [ACKEYBRD.XPR](https://archive.org/download/CD_Labelmaker_Memorex_Clip_Art_Images_version_4.6_Memtek_Products_Inc._1999/CD%20Labelmaker%20%28Memorex%29%28Clip%20Art%20Images%29%28version%204.6%29%28Memtek%20Products%2C%20Inc.%29%281999%29.iso/CD%20LabelMaker%2FSample%20Designs%2FACKEYBRD.XPR), 45,754 bytes, audio cassette
- [MDVICTR.XPR](https://archive.org/download/CD_Labelmaker_Memorex_Clip_Art_Images_version_4.6_Memtek_Products_Inc._1999/CD%20Labelmaker%20%28Memorex%29%28Clip%20Art%20Images%29%28version%204.6%29%28Memtek%20Products%2C%20Inc.%29%281999%29.iso/CD%20LabelMaker%2FSample%20Designs%2FMDVICTR.XPR), 79,266 bytes, MiniDisc
- [FDRIBBNS.XPR](https://archive.org/download/CD_Labelmaker_Memorex_Clip_Art_Images_version_4.6_Memtek_Products_Inc._1999/CD%20Labelmaker%20%28Memorex%29%28Clip%20Art%20Images%29%28version%204.6%29%28Memtek%20Products%2C%20Inc.%29%281999%29.iso/CD%20LabelMaker%2FSample%20Designs%2FFDRIBBNS.XPR), 233,899 bytes, floppy disk

## Original software

- [Memorex CD LabelMaker 4.6](https://archive.org/details/CD_Labelmaker_Memorex_Clip_Art_Images_version_4.6_Memtek_Products_Inc._1999), 1999: the program, manuals in five languages and the samples
- [Memorex CD LabelMaker 5](https://archive.org/details/memorex-cd-dvd-label-maker-system), 2001: saves `.gds`; [second copy](https://archive.org/details/Nova_MemorexLabelMaker5_USA)
- [Memorex exPressit SE 2.1](https://archive.org/details/memorex-expressit-se-2.1), 2003: with `.exp` samples
- [Memorex exPressit Label Design Studio 4.3](https://archive.org/details/exPressit), 2006

None of them was opened for this page.

## Related formats

None known.

## Technical specification

A tree of named objects and properties, as Delphi writes it. The start of the samples holds the name of the file with its old folder (`FileName`), `ViewMargin`, and `CurrentDocument` with a `TDocument` whose `PaperName` is `A4` and whose `PageOrientation` is `Portrait` or `Landscape`. The rest was not looked at.

## Open questions and notes

- Lists of file endings give `.ecd` for a "LabelMaker" of Memorex. No such file is on the discs above, and the manual and the help don't name it.

## Sources

- [Manual of CD LabelMaker 4.6](https://archive.org/download/CD_Labelmaker_Memorex_Clip_Art_Images_version_4.6_Memtek_Products_Inc._1999/CD%20Labelmaker%20%28Memorex%29%28Clip%20Art%20Images%29%28version%204.6%29%28Memtek%20Products%2C%20Inc.%29%281999%29.iso/CD%20LabelMaker%2FMANUAL%2FENGLISH%2FMANUAL.PDF)
- [Help of CD LabelMaker 5](https://archive.org/download/memorex-cd-dvd-label-maker-system/Memorex%20CD%20%26%20DVD%20LabelMaker%20System.iso/IMAGE%2FHelp%2FEnglish%2FCD%20LabelMaker%205%20Help.pdf)
