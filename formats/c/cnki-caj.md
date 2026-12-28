---
id: cnki-caj
name: "CNKI papers (CAJ, KDH, NH)"
also_known_as: ["China Academic Journals", "CAJViewer document"]
kinds: ["document, catalogue or container", "fax or scanned page"]
extensions: ["caj", "kdh", "nh"]
mime_types: []
platforms: ["Windows"]
developers: ["CNKI"]
first_released: "~1997"
date_basis: "sourced limit: [CNKI on Wikipedia](https://en.wikipedia.org/wiki/CNKI), start of the CD-ROM edition of the journals; the first file of this kind was not checked; January 1997"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "date", "versions"]
---

# CNKI papers (CAJ, KDH, NH)

Papers and theses from CNKI, the great Chinese library of journals. The ending `.caj` covers several quite different layouts, some of them only scanned pages, some of them a PDF in a wrapper.

## How to recognise it

| Start of the file | Kind |
|---|---|
| `CAJ` | holds a PDF inside |
| `HN` | pages of its own, mostly scanned pictures |
| `C8` | like `HN`, with a shorter header |
| `%PDF` | a plain PDF under another name |
| `KDH ` | a PDF that has been scrambled |
| `TEB` | another kind |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| CAJViewer (closed) | the original program |
| caj2pdf | open source; turns many of the files into PDF |

## Documentation

- [caj2pdf](https://github.com/caj2pdf/caj2pdf/blob/6c4bc32b15ce748d211f45d536f5d5511ef9f368/README.md): a free converter; [cajparser.py](https://github.com/caj2pdf/caj2pdf/blob/6c4bc32b15ce748d211f45d536f5d5511ef9f368/cajparser.py) holds the offsets
- [Notes on the format](https://github.com/caj2pdf/caj2pdf/wiki), wiki of caj2pdf
- [CNKI](https://en.wikipedia.org/wiki/CNKI) on Wikipedia
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-c.html)

## Samples

None recorded yet.

## Original software

- [CAJViewer 5.5](https://web.archive.org/web/20040705045745/http://cajviewer.cnki.net:80/cajview_page/CAJViewer5.5.exe), saved in 2004, for Windows
- [CAJViewer 5.5 with text recognition](https://web.archive.org/web/20040630155132/http://cajviewer.cnki.net:80/cajview_page/CAJViewer_Simple_OCR5.5.exe), saved in 2004, for Windows
- [CAJViewer 7.2](https://web.archive.org/web/20140808013921/http://cajviewer.cnki.net/download/CAJViewer%207.2_big5.self.zip), a version in traditional Chinese characters, saved in 2014
- [CAJViewer for Android](https://web.archive.org/web/20130702023950/http://cajviewer.cnki.net:80/download/cajviewer.apk), saved in 2013

All are free readers from the site of the maker. The files are saved in the web archive; none was opened for this page.

## Related formats

None known.

## Technical specification

From the source code of caj2pdf. Offsets are hexadecimal.

| Kind | Number of pages at | Table of contents at |
|---|---|---|
| `CAJ` | 10 | 110 |
| `HN` | 90 | 158 |
| `C8` | 8 | none |

One entry of the table of contents takes 308 bytes: 256 for the title, then the numbers of the chapter and the page as text, and the level at the end. Chinese text is in GB18030.

The scanned pages in `HN` and `C8` files use one of four kinds of picture: 0 is JBIG, 1 is JPEG, 2 is JPEG stored upside down, and 3 is JBIG2.

## Open questions and notes

None recorded yet.

## Sources

- [caj2pdf](https://github.com/caj2pdf/caj2pdf/blob/6c4bc32b15ce748d211f45d536f5d5511ef9f368/README.md)
- [cajparser.py](https://github.com/caj2pdf/caj2pdf/blob/6c4bc32b15ce748d211f45d536f5d5511ef9f368/cajparser.py)
- [Notes on the format](https://github.com/caj2pdf/caj2pdf/wiki)
- [CNKI](https://en.wikipedia.org/wiki/CNKI)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-c.html)
