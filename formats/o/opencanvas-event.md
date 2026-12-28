---
id: opencanvas-event
name: "openCanvas event file"
also_known_as: ["openCanvas replay"]
kinds: ["animation", "raster"]
extensions: ["wpe", "oes", "oe3", "oe4", "oe6"]
mime_types: []
platforms: ["Windows"]
developers: ["PGN Corp."]
first_released: "<=2000"
date_basis: "sourced limit: file date of the oldest sample on a disc with openCanvas 2; 2000-09-26"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "reverse engineering"]
---

# openCanvas event file

A recording of how a picture was painted in openCanvas, a paint program for Windows. The program can play it back at the speed of the painter, or give each stroke the same time. The finished picture has a file of its own, with another ending.

## How to recognise it

By TrID, an `.oes` file starts with the text `OTNL`, and the bytes `00 01`, then seven zeros, stand at offset 7. The texts `OBEV` and `OEVP` stand further on. For the other endings no source says how the file starts.

## Versions and variants

| Ending | Version of openCanvas |
|---|---|
| `.wpe` | 1 |
| `.oes` | 2 |
| `.oe3` | 3 |
| `.oe4` | 4 |
| `.oe6` | 6 |

No source was found for an ending of version 5. The finished pictures are `.wpb` in version 1 and `.oci` from version 2 on.

## What opens it

| Program | What it does |
|---|---|
| [openCanvas](https://store.steampowered.com/app/398810/_/) (Windows; closed, still sold) | records and plays them |

## Documentation

- [Thread in the XnView forum](https://newsgroup.xnview.com/viewtopic.php?p=43529) (2007): endings of versions 1 to 4
- [OpenCanvas](https://en.wikibooks.org/wiki/OpenCanvas), at Wikibooks: how to record and play in version 1
- [openCanvas](https://en.wikipedia.org/wiki/OpenCanvas), at Wikipedia: versions and dates
- [TrID's definition of `.oes`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/o/oes.trid.xml), from 3 files

## Samples

[DELETER CG illust 2E](https://archive.org/details/deleter-cg-illust-2-e), an edition of openCanvas 2, has 34 `.wpe` and 21 `.oes` files, most of them in its folder `data`, the others in the program's folder `samples`. They are dated from September 2000 to November 2001. They were not opened for this page.

Users share files in [a thread at Steam](https://steamcommunity.com/app/301610/discussions/0/622954023414073456). They were not opened for this page. One is larger than 80 MB.

## Original software

- [DELETER CG illust 2E](https://archive.org/details/deleter-cg-illust-2-e) for Windows, from 2002, an edition of openCanvas 2
- [openCanvas 4.5.20](https://archive.org/details/open-canvas-4.5) for Windows, 2007
- [openCanvas 5.05e](https://archive.org/details/setup_oC5_05e) for Windows, 2011

None of them was opened for this page.

## Related formats

- [WPB (openCanvas)](../w/wpb-opencanvas.md): the finished picture of version 1
- [Drawpile recording (DPREC, DPTXT)](../d/drawpile-recording.md): recordings of an open paint program

## Technical specification

Nobody seems to have described the format.

## Open questions and notes

None recorded yet.

## Sources

- [Thread in the XnView forum](https://newsgroup.xnview.com/viewtopic.php?p=43529)
- [OpenCanvas](https://en.wikibooks.org/wiki/OpenCanvas)
- [openCanvas](https://en.wikipedia.org/wiki/OpenCanvas)
- Date: [list of the files](https://archive.org/details/deleter-cg-illust-2-e) on the disc DELETER CG illust 2E
- [TrID's definition of `.oes`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/o/oes.trid.xml)
