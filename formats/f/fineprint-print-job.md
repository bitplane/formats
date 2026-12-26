---
id: fineprint-print-job
name: "FinePrint print job"
also_known_as: ["FP"]
kinds: ["document, catalogue or container"]
extensions: ["fp"]
mime_types: []
platforms: ["Windows"]
developers: ["FinePrint Software"]
first_released: "<=2005"
date_basis: "sourced limit: the oldest page of the maker that was read"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "reverse engineering"]
---

# FinePrint print job

Printed pages that FinePrint keeps in a file instead of sending them to the printer. FinePrint is a printer driver for Windows that puts several pages on one sheet.

## How to recognise it

Starts with the letters `FIN`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| FinePrint (Windows, closed) | saves and opens the file, and can then print it |

The program was not run for this page.

## Documentation

No description of the bytes was found.

- [Saving and restoring print jobs](https://fineprint.com/fptutorial/saving-and-restoring-print-jobs/), from the maker's tutorial
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fp.trid.xml), made from 10 files

## Samples

None recorded yet.

## Original software

- [FinePrint](https://fineprint.com/), the maker's site with the present version
- [Maker's page of January 2005](https://web.archive.org/web/20050101035642/http://www.fineprint.com:80/), in the Wayback Machine

## Related formats

None known.

## Technical specification

Only the three letters at the start are known. The bytes after the start aren't described anywhere that was found.

The program saves every print job by itself as an `.fp` file in the folder `Autosave`. One can save a job by hand too. A saved job that is opened is added to the end of the pages already there.

## Open questions and notes

- Print one page and look at the file. A driver of this kind could keep the pages as Windows drawings, which would be easy to see

## Sources

- The date: [maker's page of January 2005](https://web.archive.org/web/20050101035642/http://www.fineprint.com:80/)
- [Saving and restoring print jobs](https://fineprint.com/fptutorial/saving-and-restoring-print-jobs/)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/fp.trid.xml)
