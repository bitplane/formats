---
id: printmaster-gold-document
name: "PrintMaster Gold document"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["car", "ban", "cal", "sig"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["printMasterDocument"]
opened_by: "nothing found"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# PrintMaster Gold document

A page made with PrintMaster Gold, a Windows program for making cards, signs, banners and calendars.

## How to recognise it

A Microsoft compound file, beginning `D0 CF 11 E0 A1 B1 1A E1`. Inside, it holds the text `PrintMaster Gold Document` (TrID, from 230 files; the ArchiveTeam wiki).

## Versions and variants

The [PrintMaster](../p/printmaster.md) page lists the versions. Version 1 files are not compound files; they begin `MLSDOC`. Versions 2 to 18.1 are.

## What opens it

No open reader for the full picture was found.

## Documentation

None found.

## Samples

- [A card project made with PrintMaster 4](https://web.archive.org/web/19980505093924/http://printmaster.com/images/gallery/freeseas/seastemp/vday4.car)

## Original software

- PrintMaster Gold; Windows 32-bit; full program
- Where: PrintMaster Gold is on archive.org in several versions
- Best starting point available: a program that writes it

## Related formats

- [PrintMaster](../p/printmaster.md): the clip art files, and the history of the program

## Technical specification

Not known. Only the outer file, a Microsoft compound file, is understood.

## Open questions and notes

- an OLE2 file with a Contents stream, so any OLE2 tool can open the wrapper
- the page itself is unread
- TrID lists 13 extensions: `.biz`, `.ban`, `.bro`, `.cal`, `.car`, `.cer`, `.env`, `.fax`, `.lbl`, `.let`, `.not`, `.nws` and `.sig`. Each is a kind of project.

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (PrintMaster Gold document)
- <https://archive.org/search?query=title%3A%28printmaster+gold%29>
- <http://fileformats.archiveteam.org/wiki/PrintMaster>
