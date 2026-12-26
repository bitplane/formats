---
id: printmaster-gold-document
name: "PrintMaster Gold document"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["ban", "bro", "biz", "cal", "car", "cer", "env", "fax", "sig", "cft", "hcr", "lbl", "let", "nws", "not", "pcr", "php", "tsh", "web", "sti", "pmx", "pm", "vfl"]
mime_types: []
platforms: ["Windows"]
developers: ["MicroLogic Software", "Broderbund Software"]
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "PrintMaster"
  pronom: ["fmt/1300", "fmt/1302"]
  wikidata: []
  loc: []
  dexvert: ["printMasterDocument"]
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "reverse engineering", "documentation"]
---

# PrintMaster Gold document

A page made with PrintMaster Gold, a Windows program for making cards, signs, banners and calendars.

## How to recognise it

Version 1 begins with the ASCII text `MLSDOC`.

Later files are Microsoft compound files, which begin `D0 CF 11 E0 A1 B1 1A E1`. Inside is a file called `PMW Document`, which begins `PrintMaster Gold Document`.

## Versions and variants

| Version | How to tell | Source |
|---|---|---|
| 1 | begins `MLSDOC`; not a compound file | [PRONOM fmt/1302](https://pronom.nationalarchives.gov.uk/fmt/1302), ArchiveTeam wiki |
| 2 to 18.1 | a compound file; the Print Shop and American Greetings programs of versions 10 to 23 share it | [PRONOM fmt/1300](https://pronom.nationalarchives.gov.uk/fmt/1300), ArchiveTeam wiki |
| Platinum 2.0, 2011, 2012 and 5.0 to 8.0 | `.pmx`: XML in a ZIP file, one ending for all projects | ArchiveTeam wiki |

Before `.pmx` each kind of project has its own ending:

| Ending | Project | Ending | Project |
|---|---|---|---|
| `.ban` | banner | `.hcr` | half-fold card |
| `.bro` | booklet, brochure | `.lbl` | label |
| `.biz` | business card | `.let` | letterhead |
| `.cal` | calendar | `.nws` | newsletter, résumé, album |
| `.car` | card | `.not` | note card |
| `.cer` | certificate | `.pcr` | postcard |
| `.env` | envelope | `.php` | quick print |
| `.fax` | fax sheet | `.tsh` | T-shirt transfer |
| `.sig` | form, sign, poster | `.web` | web page |
| `.cft` | craft | `.sti` | sticker |

PRONOM has the same 20 endings, and for version 1 only `.ban`, `.cal`, `.car`, `.let` and `.sig`.

## What opens it

No open reader for the full picture was found.

## Documentation

- [ArchiveTeam wiki: PrintMaster](https://fileformats.archiveteam.org/wiki/PrintMaster): which version writes which kind of file, and the endings
- [Project file version compatibility](http://forums.encoreusa.com/tm.asp?m=37111): the maker's forum, named by the wiki (not checked)

## Samples

- [A card project made with PrintMaster 4](https://web.archive.org/web/19980505093924/http://printmaster.com/images/gallery/freeseas/seastemp/vday4.car)

## Original software

- PrintMaster Gold, a Windows program, is on [archive.org](https://archive.org/search?query=title%3A%28printmaster+gold%29) in several versions, for example [version 1](https://archive.org/details/msdos_PrintMaster_Gold_1.00.04_5.25)
- [PrintMaster 7 for Windows 95](https://archive.org/details/PrintMaster_v7.0_-_Win95_Eng)

## Related formats

- [PrintMaster](../p/printmaster.md): the clip art files of the first, older program

## Technical specification

Not known. Only the outer file, a Microsoft compound file, is understood.

## Open questions and notes

- Any tool for compound files can open the outer file, which has a stream called `Contents`. The page inside has not been worked out.
- TrID knows 13 of the endings, from 230 files.
- PRONOM's text calls the common format of versions 10 to 23 one of Broderbund; the wiki has it from version 2 on, when MicroLogic and Mindscape sold the program.
- FILExt's list has [`.pm`](https://filext.com/list/p) for a picture in one colour from PrintMaster (not checked: the site refuses automated readers), and FileExtensions.org has [`.vfl`](https://www.file-extensions.org/file-types/bitmap-image-files?page=3) for clip art of PrintMaster Gold (not checked: the site refuses automated readers). Neither was seen

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (PrintMaster Gold document)
- [PRONOM fmt/1300](https://pronom.nationalarchives.gov.uk/fmt/1300) and [PRONOM fmt/1302](https://pronom.nationalarchives.gov.uk/fmt/1302)
- [ArchiveTeam wiki: PrintMaster](https://fileformats.archiveteam.org/wiki/PrintMaster)
- [Project file version compatibility](http://forums.encoreusa.com/tm.asp?m=37111)
