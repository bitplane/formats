---
id: persuasion-presentation
name: "Persuasion presentation"
also_known_as: ["Aldus Persuasion", "Adobe Persuasion"]
kinds: ["document, catalogue or container"]
extensions: ["pr2", "pr3", "pn4", "prf", "ppf", "at2", "at3", "at4", "atf"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Aldus", "Adobe"]
first_released: "1988"
date_basis: "sourced limit: the year of the program"
registry_ids:
  just_solve: "Persuasion"
  pronom: ["fmt/1701", "fmt/1702", "fmt/1703", "fmt/1704", "fmt/1705", "fmt/1706", "fmt/1707", "fmt/1708", "fmt/1709", "fmt/1710"]
  wikidata: ["Q3780669"]
  loc: []
  dexvert: ["aldusPersuasionPlayerFile"]
opened_by: "original software"
status: researched
needs: ["specification"]
---

# Persuasion presentation

Slides made with Persuasion, a presentation program for the Macintosh and later for Windows. Peter Polash wrote it and Aldus sold it. Adobe took it over with Aldus and stopped it in September 1997.

## How to recognise it

TrID gives the first bytes of the kinds below. They come from few files, between 2 and 22 for each kind. Nothing here was checked with a file.

| Kind | First bytes |
|---|---|
| Mac, version 1 | `00 08`, and `00 03` at offset 7 |
| Mac, version 2 | `00 0F`, and `00 03` at offset 7 |
| Mac, version 2.1 | `00 14`, and `00 03` at offset 7 |
| Mac, version 3 | `00 29`, and `56 03` at offset 7 |
| Mac, version 4 | `00 35`, and `56 88` at offset 7 |
| Windows | `00 00 00 00 00 00 FF 99`, and `SP` at offset 108 |
| Interchange file | `ROOT`, `8E 00 00 00`, `Presentation Interchange` |
| AutoTemplate interchange file | `ROOT`, `8E 00 00 00`, `AutoTemplate Interchange` |

## Versions and variants

| Ending | What it is |
|---|---|
| none | Macintosh presentation |
| `.pr2`, `.pr3`, `.pn4` | presentation of version 2, 3 and 4 |
| `.prf` | interchange file, for moving slides between Macintosh and Windows |
| `.ppf` | file for the player program |
| `.at2`, `.at3`, `.at4` | AutoTemplate: a design for new presentations |
| `.atf` | AutoTemplate interchange file |

The Macintosh and Windows programs do not read each other's presentations. That is what the interchange file is for.

## What opens it

| Program | What it does |
|---|---|
| Persuasion | the closed program itself |

The tool dexvert takes the pictures out of player files, `.ppf`. [Its notes](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/document/aldusPersuasionPlayerFile.js) treat such a file as a row of GIF pictures, with a small one first.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Just Solve wiki: Persuasion](http://fileformats.archiveteam.org/wiki/Persuasion), with the kinds of file and their endings
- [Adobe Persuasion 4.0](https://archive.org/details/adobepersuasionv00adob), the manual, and [Classroom in a Book](https://archive.org/details/adobe-persuasion-4-classroom-in-abook-1996) (1996). Not opened for this page

## Samples

- CD of [Adobe Persuasion 4.0](https://archive.org/details/adobe-persuasion-4.0): 214 `.atf` files, such as [3DBOX35.ATF](https://archive.org/download/adobe-persuasion-4.0/adobe-persuasion-4.0-cd1.iso/TEMPLATE%2F35MM%2F3DBOX35.ATF); three `.pn4`, such as [WLAYERS.PN4](https://archive.org/download/adobe-persuasion-4.0/adobe-persuasion-4.0-cd1.iso/WELCOME%2FTUTORIAL%2F1LAYERS%2FWLAYERS.PN4); and one `.prf`, [COLORPAL.PRF](https://archive.org/download/adobe-persuasion-4.0/adobe-persuasion-4.0-cd1.iso/TECHINFO%2FCOLORPAL%2FCOLORPAL.PRF)

## Original software

- [WinWorld: Aldus Persuasion](https://winworldpc.com/product/aldus-persuasion), about version 2.0 for Windows
- [Adobe Persuasion 4.0](https://archive.org/details/adobe-persuasion-4.0) (1996)
- [Aldus Persuasion 2.1 for Windows](https://archive.org/details/aldus-persuasion-v-2.1-for-windows-aldus-1992) (1992), nine disks, with a player for DOS

None of them was opened for this page.

## Related formats

- [GIF](../g/gif.md): the pictures in player files
- [PowerPoint embedded images (PPT / PPS)](../p/powerpoint-embedded-images.md): pictures in the presentations of a rival program

## Technical specification

Not known. The wiki gives no layout, and dexvert only reads the player files.

## Open questions and notes

- How slides, drawings and pictures are stored is not known.
- The wiki gives the Macintosh type code `PRS1`.

## Sources

- Date and history: [Wikipedia, Adobe Persuasion](https://en.wikipedia.org/wiki/Adobe_Persuasion): version 1.0 came out in November 1988
- [Just Solve wiki: Persuasion](http://fileformats.archiveteam.org/wiki/Persuasion): kinds, endings, PRONOM numbers
- First bytes: [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
- [WinWorld: Aldus Persuasion](https://winworldpc.com/product/aldus-persuasion)
- File list of the CD of [Adobe Persuasion 4.0](https://archive.org/details/adobe-persuasion-4.0)
