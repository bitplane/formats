---
id: winfax-cover-page
name: "WinFax Cover Page"
also_known_as: ["CVP"]
kinds: ["fax or scanned page"]
extensions: ["cvp"]
mime_types: []
platforms: ["Windows"]
developers: ["Delrina", "Symantec"]
first_released: "<=1992"
date_basis: "sourced limit: files on the disks of WinFax PRO 3.0"
registry_ids:
  just_solve: "WinFax Cover Page"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# WinFax Cover Page

Cover pages for faxes from WinFax, a fax program for Windows by Delrina.

## How to recognise it

Files start with `0C BD`. TrID also looks for `00 C0 06` at byte 17 and the text "FAX".

## Versions and variants

WinFax also has two files that belong to the cover page:

- `.cvr`: the text that was filled into a cover page
- `.cvl`: a library of cover pages, in version 3.0

WinFax PRO 10 also has a "Quick Cover Page". It is kept as a [fax picture](../w/winfax-fax-image.md) (`.fxs`), so that nothing has to be converted when it is sent.

## What opens it

| Program | What it does |
|---|---|
| WinFax | the original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [WinFax PRO 10 user's guide](https://archive.org/details/manualzilla-id-7254620), full text
- [WinFax PRO 3.0 user's guide](https://archive.org/details/winfaxproversion0000unse), [4.0](https://archive.org/details/delrinawinfaxpro00delr) and [8.0](https://archive.org/details/winfaxprousersgu0000unse), on loan
- [WinFax Lite user's guide](https://archive.org/details/winfaxlite0000vari) (1992), on loan
- [Delrina Communications Suite 2.1](https://archive.org/details/delrinacommunica00delr) (1994), on loan; it lists the files of WinFax by ending

They tell how to use cover pages, not how the file is laid out.

## Samples

- [Magazyn Enter - CDROM 06.1999](https://archive.org/details/enter_06_1999_1) → DEMA/Wfxtrial/data1.cab → CDCYF*/*.CVP
- [WinFax PRO 3.0](https://archive.org/details/win-fax-pro-3.0): `BASIC.CV_`, `BASIC1.CV_` to `BASIC5.CV_` and `COVER1.CV_` on disk 1, packed by the installer
- [WinFax PRO 7.0](https://archive.org/details/delrina-winfax-pro-7.0): `WIZSIMPL.CV_`, `WIZHEARD.CV_` and two more, packed

## Original software

- [WinFax PRO Test Drive](https://archive.org/details/FAXDEMO) (1991), Windows 3, a demo
- [WinFax Lite](https://archive.org/details/winfaxlite) (1992)
- [WinFax PRO 3.0](https://archive.org/details/win-fax-pro-3.0) (files of 1992), three floppy disks
- [WinFax PRO 4.0](https://archive.org/details/delrina_winfaxprov40) (1994), five floppy disks, and [another copy](https://archive.org/details/disk-2_20230612)
- [WinFax PRO 7.0](https://archive.org/details/delrina-winfax-pro-7.0) (1995), CD
- [WinFax PRO 8.0](https://archive.org/details/symantec-winfax-pro-8.0) (1997), by Symantec
- [WinFax PRO 10.0](https://archive.org/details/win-fax-pro) and [10.02](https://archive.org/details/symantec-winfax-pro-10.02), the last version, for Windows 95 to XP

None of them was opened for this page.

## Related formats

- [WinFax Fax Image](../w/winfax-fax-image.md): the faxes of the same program
- [Windows Fax cover page](../w/windows-fax-cover-page.md): the same idea by Microsoft

## Technical specification

Not written yet.

## Open questions and notes

- The first WinFax is of 1990. No source says that it had this file already.
- Later WinFax versions were sold by Symantec.

## Sources

- Date: `BASIC.CV_` on the disks of [WinFax PRO 3.0](https://archive.org/details/win-fax-pro-3.0), files of September to November 1992; the first WinFax: <https://en.wikipedia.org/wiki/WinFax>
- `.cvr` and `.cvl`: [WinFax PRO 3.0 user's guide](https://archive.org/details/winfaxproversion0000unse), read through full-text search
- Quick Cover Page: [WinFax PRO 10 user's guide](https://archive.org/details/manualzilla-id-7254620)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WinFax_Cover_Page), CC0
- <https://archive.org/details/enter_06_1999_1>
- <https://archive.org/details/disk-2_20230612>
- [TrID definitions](https://mark0.net/soft-trid-e.html)
