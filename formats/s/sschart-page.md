---
id: sschart-page
name: "SSChart page layout"
also_known_as: ["SSC"]
kinds: ["vector"]
extensions: ["ssc"]
mime_types: []
platforms: ["Windows"]
developers: ["Simian Savants"]
first_released: "<=1999"
date_basis: "sourced limit: copyright year of version 1.30"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering"]
---

# SSChart page layout

A page of share price charts in SSChart, a program for Windows. The file doesn't hold drawn charts. It says which shares are shown on the page, and in which style and colours.

## How to recognise it

There is no text or number at the start that is made for telling the type. The one file looked at starts with the number 2 twice.

## Versions and variants

None recorded. Version 1.30 has the copyright year 1999, and the maker's page of December 2004 offered version 2.59.

## What opens it

| Program | What it does |
|---|---|
| SSChart (Windows) | the program itself |

The program was not run for this page.

## Documentation

No description was found. What is under Specification was read from one file.

- [Maker's page](https://web.archive.org/web/20041215133655/http://www.simiansavants.com:80/) of December 2004, in the Wayback Machine

## Samples

- `Pages.ssc` in [SSChart 1.30](https://archive.org/details/ssc130_zip). It is the only one looked at

## Original software

- [SSChart 1.30](https://archive.org/details/ssc130_zip) (1999) for Windows. Only the example and the help files were opened

## Related formats

None known.

## Technical specification

The example is 3,900 bytes long and holds two charts, one of Microsoft and one of Intel. The numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 2, probably the number of charts |
| 4 | 4 | 2, not understood |
| 8 | 1,944 each | the charts |
| 3,896 | 4 | not understood |

Within the file these parts of the first chart could be told. Those of the second chart come 1,944 bytes later:

| Offset | Meaning |
|---|---|
| 308 | name of the file with the chart settings, here `Daily.fav`. The dot is a zero byte |
| 368 | name of the company, `Microsoft Corporation - Common Stock` |
| 436 | several colours of 4 bytes each, among them `FF FF FF 00` |
| 456, 684 | the short name of the share, `MSFT` |

Next to it the program keeps `.fav` files with the settings of a chart and `.slf` files with lists of shares.

## Open questions and notes

- Compare pages with one, two and three charts

## Sources

- The date: [SSChart 1.30](https://archive.org/details/ssc130_zip), whose text says "(c) 1999"
- [Maker's page](https://web.archive.org/web/20041215133655/http://www.simiansavants.com:80/)
