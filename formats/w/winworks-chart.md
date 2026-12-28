---
id: winworks-chart
name: "WinWorks chart"
also_known_as: ["PFS: WindowWorks chart"]
kinds: ["vector"]
extensions: ["cht"]
mime_types: []
platforms: ["Windows"]
developers: ["Spinnaker Software"]
first_released: "<=1992"
date_basis: "sourced limit: a review of PFS: WindowWorks in April 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# WinWorks chart

Charts made from tables by PFS: WindowWorks, a package for Windows 3.0 by Spinnaker Software. It put a word processor, spreadsheet, chart maker, database, label maker, address book and a program for modems into one window. SoftKey sold it later. The files themselves say "WinWorks", which is also the name of the program's folder.

## How to recognise it

By TrID's list, made from 4 files, `WinWorks Chart` stands at offset 6. The text `WinWorks Chart ID` comes later in the file.

The other files of the package begin in the same way:

| File | At offset 6 |
|---|---|
| chart, `.cht` | `WinWorks Chart` |
| spreadsheet, `.wpl` | `WinWorks SpreadSheet` |
| text, `.wpd` | `WINWORKS DOCUMENT` |
| template for a text, `.wpt` | `WINWORKS TEMPLATE` |
| layout of a database, `.wdf` | `WINWORKS DB DEFINITION` |

Many other chart programs use the ending `.cht`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PFS: WindowWorks (Windows, closed) | the program itself |

## Documentation

No description was found.

- [TrID's definition of the chart](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cht-winworks.trid.xml), from 4 files
- [TrID's definition of the text](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/wpd-winworks.trid.xml), from 7 files
- [TrID's definition of the text template](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/wpt-winworks.trid.xml), from 7 files
- [TrID's definition of the spreadsheet](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/wpl-winworks.trid.xml), from 4 files
- [TrID's definition of the database layout](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/wdf-winworks.trid.xml), from 4 files
- [Review of PFS: WindowWorks](https://www.atarimagazines.com/compute/issue139/120_PFS_WindowWorks.php) in COMPUTE! 139, April 1992
- [Spinnaker Software at Wikipedia](https://en.wikipedia.org/wiki/Spinnaker_Software)

## Samples

None recorded yet.

## Original software

- [PFS: WindowWorks 2 with a multimedia tutor](https://archive.org/details/pfs-window-works-v-2-with-multimedia-tutor) (1993) at the Internet Archive; the program is in the folder `WINWORKS`
- [Softkey SOHO Bundle](https://archive.org/details/softkey-soho-bundle-1996-09-english-cd) (1996) at the Internet Archive, with WindowWorks 2.5a
- [Windows Works 2](https://archive.org/details/winworks-v2) at the Internet Archive, a file `winworks.zip` without further description

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Only the first bytes are known. What the 6 bytes before the name mean isn't known.

## Open questions and notes

- The disc with the tutor has 210 letters as `.wpd`, but no chart was seen in its list of files. The program's own packed files weren't looked into.

## Sources

- Date: [review in COMPUTE! 139](https://www.atarimagazines.com/compute/issue139/120_PFS_WindowWorks.php), April 1992, which names the chart maker
- [Softkey SOHO Bundle](https://archive.org/details/softkey-soho-bundle-1996-09-english-cd)
- [PFS: WindowWorks 2](https://archive.org/details/pfs-window-works-v-2-with-multimedia-tutor)
- [TrID's definition of the chart](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cht-winworks.trid.xml)
- [TrID's definition of the text](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/wpd-winworks.trid.xml)
- [TrID's definition of the text template](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/wpt-winworks.trid.xml)
- [TrID's definition of the spreadsheet](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/wpl-winworks.trid.xml)
- [TrID's definition of the database layout](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/wdf-winworks.trid.xml)
- [Spinnaker Software at Wikipedia](https://en.wikipedia.org/wiki/Spinnaker_Software)
