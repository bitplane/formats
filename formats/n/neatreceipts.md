---
id: neatreceipts
name: "NeatReceipts"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["nrx", "nrf", "nrt", "nrbak", "nwbak"]
mime_types: []
platforms: ["Windows"]
developers: ["The Neat Company"]
first_released: "2004"
date_basis: "sourced"
registry_ids:
  just_solve: "NeatReceipts"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "samples", "reverse engineering"]
---

# NeatReceipts

Scans of receipts, documents and business cards with what the program read from them, saved by the program that came with the NeatReceipts scanner. The program itself keeps everything in a database. These files are made when a folder is exported, to hand it on to another user. The company later used the names NeatDesk and NeatWorks, and stopped making scanners in 2016.

## How to recognise it

No signature is recorded. The extension says what is inside:

| Extension | Content | Source |
|---|---|---|
| `.nrx` | one or more folders of receipts | manual of NeatWorks 4 |
| `.nrf` | folders of documents | the same |
| `.nrt` | contacts, which come from business cards | the same |
| `.nrbak` | backup of the whole database, NeatReceipts and NeatWorks 2.8 to 4.6 | instructions on the CD of NeatWorks 4.9 |
| `.nwbak` | the same after it was converted for 4.9 | the same |

## Versions and variants

NeatWorks 4.9.5 has another kind of database than the versions before it. A converter on its CD turns backups of versions 2.8 to 4.6 into the new kind. Users of 2.7 and older have to move to version 3.0 first.

## What opens it

| Program | What it does |
|---|---|
| NeatReceipts, NeatWorks (Windows) | the program itself: writes the files with Export, and reads them with a double click or Import |

No open reader was found.

This comes from the program's manual. No files have been opened to test it.

## Documentation

- [NeatReceipts overview](https://support.neat.com/neatreceipt/neat-receipts-mobile-scanner-overview), about the scanner
- [History of the company](https://www.neat.com/our-history)
- [Review of NeatReceipts](https://www.thebalancesmb.com/neat-receipts-review-1294154) ([archived copy](https://web.archive.org/web/20220816235959/https://www.thebalancesmb.com/neat-receipts-review-1294154))
- [NeatWorks 4 manual](https://archive.org/details/manualzilla-id-7260006), 2008: how folders are exported and imported
- [Instructions for moving to NeatWorks 4.9.5](https://archive.org/download/neat-works-4.9/NeatWorks4.9.iso/Instructions%2FNeatMigrationInstructions.html), from the CD

## Samples

None recorded yet.

## Original software

- [NEAT Business Cards 2.1](https://archive.org/details/neat-business-cards-2.1), 2007, for Windows: image of the CD, with the manual as a PDF. This is the program for business cards alone
- [NeatWorks 4.9](https://archive.org/details/neat-works-4.9), 2010, for Windows: image of the CD with the full installer (4.9.5), the converter for older databases and the manual
- [NeatWorks 3.5.7.3 and Neat 4.0 and 4.5 for the Mac](https://archive.org/details/neat-works-for-mac-3.5.7.3-release). Whether they use the same files was not found out

None of them was opened for this page.

No copy of a version called NeatReceipts was found.

## Related formats

- [TIFF](../t/tiff.md), [JPEG](../j/jpeg.md): the pictures inside

## Technical specification

The wiki says that the files are the maker's own binary format, with ordinary [TIFF](../t/tiff.md) or [JPEG](../j/jpeg.md) files inside. Nothing more was found.

## Open questions and notes

- The program can also pack an exported file in a ZIP archive. It must be unpacked again before it is imported.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NeatReceipts), CC0
- Date: <https://www.neat.com/our-history>
- [NeatWorks 4 manual](https://archive.org/details/manualzilla-id-7260006), The Neat Company, 2008
- [Instructions for moving to NeatWorks 4.9.5](https://archive.org/download/neat-works-4.9/NeatWorks4.9.iso/Instructions%2FNeatMigrationInstructions.html)
