---
id: comic-life
name: "Comic Life (COMICDOC, COMICLIFE)"
also_known_as: ["Comic Life document", "Comic Archive", "Comic Life 2 Archive"]
kinds: ["document, catalogue or container"]
extensions: ["comicdoc", "cl2doc", "cl2arc", "comiclife"]
mime_types: []
platforms: ["macOS", "Windows", "iOS"]
developers: ["plasq"]
first_released: "2005"
date_basis: "sourced: [history of Comic Life](https://plasq.com/downloads/comiclife/mac/history/), release of 1.0, 12 April 2005"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# Comic Life (COMICDOC, COMICLIFE)

Comic pages made with Comic Life: panels with the user's own photographs, speech balloons and lettering, set up from templates.

## How to recognise it

| Ending | Start of the file |
|---|---|
| `.comicdoc` | `fLmC0001` |
| `.cl2arc` | `fLmC0001Contents` |
| `.comiclife` | `fLmC0011` |

These marks come from the lists of TrID, made from 81, 8 and 7 files.

## Versions and variants

| Program | Endings |
|---|---|
| Comic Life 1 (2005) | `.comicdoc` |
| Comic Life 2 (2010) | `.cl2doc`; `.cl2arc` for the archive |
| Comic Life 3 | `.comiclife`, called "Comic Archive" |

Files of Comic Life 2.1 and later cannot be read by 2.0, because the layout was changed to fit the iPad version. The iPad program only takes archives.

## What opens it

| Program | What it does |
|---|---|
| Comic Life (macOS, Windows, iOS, closed) | the original program |
| comiclife-toolkit | open source; takes the text out of a `.comiclife` file and puts changed text back |

## Documentation

- [History of Comic Life 1](https://plasq.com/downloads/comiclife/mac/history/) and [of Comic Life 2](https://plasq.com/downloads/comiclife2/mac/history/), plasq
- [Getting started with Comic Life 3](https://plasq.com/manuals/comiclife/3.0/comiclife-3.0-gettingstarted.pdf), plasq
- [Files for the iPad version](https://help.plasq.com/mobile/comiclife/1.2/en/share/import.html), plasq
- [comiclife-toolkit](https://github.com/captainbluehacks/comiclife-toolkit/blob/87ea569073c980e92a5475875610243a00e8d2d1/README.md)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-c.html)

## Samples

None recorded yet.

## Original software

- [Download page of the maker](https://plasq.com/downloads/comic-life-desktop/), plasq: the present version, for macOS and Windows
- [Comic Life 1.2.4](https://archive.org/details/comic-life-1.2.4-mac), 2006, for Mac OS X

None of them was opened for this page.

## Related formats

None known.

## Technical specification

From the page of comiclife-toolkit: a `.comiclife` file has a header of 8 bytes, and after it comes a tar archive. The page description in it is `index.xml.gz`, XML packed with gzip. The lettering stands in `pq:tspan` elements. The pictures are in the same archive.

## Open questions and notes

- Version 1 could point to pictures outside the document. Such a document is not complete by itself.

## Sources

- [History of Comic Life 1](https://plasq.com/downloads/comiclife/mac/history/)
- [of Comic Life 2](https://plasq.com/downloads/comiclife2/mac/history/)
- [Getting started with Comic Life 3](https://plasq.com/manuals/comiclife/3.0/comiclife-3.0-gettingstarted.pdf)
- [Files for the iPad version](https://help.plasq.com/mobile/comiclife/1.2/en/share/import.html)
- [comiclife-toolkit](https://github.com/captainbluehacks/comiclife-toolkit/blob/87ea569073c980e92a5475875610243a00e8d2d1/README.md)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-c.html)
