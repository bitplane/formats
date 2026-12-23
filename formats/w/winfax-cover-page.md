---
id: winfax-cover-page
name: "WinFax Cover Page"
also_known_as: ["CVP"]
kinds: ["fax or scanned page"]
extensions: ["cvp"]
mime_types: []
platforms: ["Windows"]
developers: ["Delrina"]
first_released: "1990"
date_basis: "estimate, with a sourced limit of >=1990"
registry_ids:
  just_solve: "WinFax Cover Page"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "reverse engineering"]
---

# WinFax Cover Page

Cover pages for faxes from WinFax, a fax program for Windows by Delrina.

## How to recognise it

Files start with `0C BD`. TrID also looks for `00 C0 06` at byte 17 and the text "FAX".

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| WinFax | the original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [Magazyn Enter - CDROM 06.1999](https://archive.org/details/enter_06_1999_1) → DEMA/Wfxtrial/data1.cab → CDCYF*/*.CVP

## Original software

- [WinFax Pro 4.0](https://archive.org/details/disk-2_20230612)

## Related formats

- [WinFax Fax Image](../w/winfax-fax-image.md): the faxes of the same program
- [Windows Fax cover page](../w/windows-fax-cover-page.md): the same idea by Microsoft

## Technical specification

Not written yet.

## Open questions and notes

- The date is a limit, the year of the first WinFax.
- Later WinFax versions were sold by Symantec.

## Sources

- Date: <https://en.wikipedia.org/wiki/WinFax>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WinFax_Cover_Page), CC0
- <https://archive.org/details/enter_06_1999_1>
- <https://archive.org/details/disk-2_20230612>
- [TrID definitions](https://mark0.net/soft-trid-e.html)
