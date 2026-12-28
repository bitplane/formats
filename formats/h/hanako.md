---
id: hanako
name: "Hanako drawing"
also_known_as: ["花子"]
kinds: ["vector"]
extensions: ["drh", "dra", "srh", "jsh", "jah", "jth", "jbh", "juh", "jhd", "jht", "jhdc", "jhtc"]
mime_types: ["application/x-js-hana"]
platforms: ["NEC PC-98", "Windows"]
developers: ["JustSystems"]
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["specification", "reverse engineering", "second reader"]
---

# Hanako drawing

Files of Hanako (花子), a Japanese drawing program by JustSystems, with versions for the NEC PC-98 and for Windows.

## How to recognise it

A drawing of the newer kind (`.jhd`, `.jhdc`) is an OLE compound file and starts with `D0 CF 11 E0 A1 B1 1A E1`. Six drawings by one author were looked at. All six have a stream whose name is the byte 4 and then `JSRV_SummaryInformation`. The four `.jhd` files also have a stream `PageCount`, the two `.jhdc` files a stream `JSCompDocument`.

Of the older kinds only the endings are known.

## Versions and variants

Each generation of the program had its own endings:

| Version | Endings |
|---|---|
| 1 | `.drh`, `.dra`; silhouettes `.srh` |
| 2 | `.jsh` |
| 3.0 | `.jah`, `.jth` |
| 3.1 | `.jbh`, `.juh` |
| 9 and later | `.jhd`, `.jht` |
| 11 and later, compressed | `.jhdc`, `.jhtc` |

| Version | Year |
|---|---|
| 1 | 1987 |
| 2, NEC PC-98 | 1989 |
| 3 | 1994 |
| 3.1 | 1995 |
| 9, the first 32-bit version | 1998 |
| 11 | 2001 |

By Wikipedia, numbers 4 to 8 were skipped, so that Hanako 9 matched the word processor Ichitaro 9. Newer ones are called by the year. Hanako 2022 was the last sold on its own. Since then it comes with Ichitaro and with office packages of the maker.

## What opens it

| Program | What it does |
|---|---|
| Hanako | commercial; Hanako 2013 reads files from version 2 on |
| [Hanako Viewer](https://www.justsystems.com/jp/download/viewer/hanako/) 7.0.1.0 (2014) | free, by JustSystems, for Windows; shows and prints files of Hanako 2, 3, 3.1 and of 9 and later |
| [HANAPS](https://www.vector.co.jp/soft/dos/art/se000348.html) | free tool for the NEC PC-98, turns `.drh` files into PostScript |

This comes from the makers' own pages. No files have been opened to test it.

## Documentation

- [List of the file endings](https://support.justsystems.com/faq/1032/app/servlet/qadoc?QID=053267), question and answer by JustSystems (Japanese)
- [Guide to the screen of Hanako Viewer](https://kinuta73.a.la9.jp/teki2/don/hanvie1/hanavall.pdf) by the site KinutaHandicraft (Japanese)

## Samples

[KinutaHandicraft](https://kinuta73.a.la9.jp/teki2/002/index.htm), a Japanese site about drawing with Hanako, offers about 28 drawings. Some have a PDF or JPEG of the same picture beside them:

- Christmas card: [`xmas.jhd`](https://kinuta73.a.la9.jp/teki2/don/xmas/xmas.jhd), [PDF](https://kinuta73.a.la9.jp/teki2/don/xmas/xmas.pdf), [JPEG](https://kinuta73.a.la9.jp/teki2/don/xmas/xmas.jpg)
- Fence: [`fence6.jhd`](https://kinuta73.a.la9.jp/teki2/don/pdf/fence6.jhd), [PDF](https://kinuta73.a.la9.jp/teki2/don/pdf/fence6.pdf)
- Guide to the viewer: [`hanavall.jhdc`](https://kinuta73.a.la9.jp/teki2/don/hanvie1/hanavall.jhdc), [PDF](https://kinuta73.a.la9.jp/teki2/don/hanvie1/hanavall.pdf)
- Map: [`akiba.jhd`](https://kinuta73.a.la9.jp/teki2/don/map_jp/akiba.jhd)
- Parts file: [`cisco2.ptm`](https://kinuta73.a.la9.jp/teki2/don/cisco/cisco2.ptm)

## Original software

- Hanako 1.2 and 2.2 for the PC-98, floppy disk images in `Utility.zip` of the [Neo Kobe PC-98 collection](https://archive.org/details/NeoKobe-NecPc-98012017-11-17): `Hanako Ver. 1.2 [FD].zip` and `Hanako Ver. 2.2 [FD].zip`, each in a folder of its name under `[Utility]`
- The free viewer is listed above

## Related formats

None recorded yet.

## Technical specification

Not known. No description of the inside of these files was found.

## Open questions and notes

- HANAPS shows that someone outside the company worked out the files of version 1. Its page doesn't describe them.
- KinutaHandicraft's table of versions has a Hanako 8 of December 1997, where Wikipedia says that there was none.

## Sources

- Date: [table of the versions of Ichitaro and Hanako](https://kinuta73.a.la9.jp/teki2/002/histo.htm) by KinutaHandicraft; [Wikipedia](https://ja.wikipedia.org/wiki/%E8%8A%B1%E5%AD%90_%28%E3%82%B0%E3%83%A9%E3%83%95%E3%82%A3%E3%83%83%E3%82%AF%E3%82%BD%E3%83%95%E3%83%88%29) has the same years for 1, 3.1, 9 and 11 (both Japanese)
- [Hanako Viewer](https://www.justsystems.com/jp/download/viewer/hanako/), page of the maker
- [Drawings at KinutaHandicraft](https://kinuta73.a.la9.jp/teki2/002/index.htm)
- [ASCII](https://ascii.jp/elem/000/000/318/318987/), news of 13 December 2000 on Hanako 11
- [List of the file endings](https://support.justsystems.com/faq/1032/app/servlet/qadoc?QID=053267)
