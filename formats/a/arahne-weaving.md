---
id: arahne-weaving
name: "Arahne weaving files"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["Linux", "macOS", "Windows"]
developers: ["Arahne"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "software that opens it"]
---

# Arahne weaving files

Text files of ArahWeave, a design program for woven cloth. A design is built from several files: the weave, the order of the threads, the yarns, the colours and the layout of the loom. The program shows from them how the cloth will look.

## How to recognise it

From TrID's sample files. They have no fixed endings, except where given.

| File | First characters |
|---|---|
| weave | `#`; the words `BINDING` and `TMAP` follow later |
| weft pattern | `#WW_CRC=` |
| yarn | `#Y_DEF=` |
| loom layout | `#LOOM_LAYOUT` |
| colours, `.col` | `#COLORMAP`, a line end, `#UTF8=` |
| cloth laid over a picture, `.drape` | `#NEW_REGION`, a line end, `#REGION_MODE=1` |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ArahWeave | makes and opens the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ArahWeave](https://www.arahne.si/products/arahweave/), Arahne: the page has a list of the picture and loom formats it reads and writes
- [ArahWeave 6.0 user's manual](https://archive.org/details/manualzilla-id-6154050), scanned pages with text. It names `.col` as the ending of colour atlases
- [Newest manual of ArahWeave](https://www.arahne.eu/pdf/aweave-EN.pdf) (PDF, over 20 MB) and [all manuals](https://www.arahne.si/detailed-users-manuals/). These were not read for this page
- [TrID's list](https://mark0.net/soft-trid-deflist.html)

## Samples

- The [demo of ArahWeave](https://www.arahne.si/software-demo) comes with 5025 weaves and 4207 fabrics. It was not opened for this page

## Original software

- [Demo versions](https://www.arahne.si/software-demo) from the maker: Linux, macOS, and Windows with Linux in a virtual machine

## Related formats

- [Weaving Information File (WIF)](../w/weaving-information-file.md): the common format for weaving programs. ArahWeave reads and writes it.

## Technical specification

No layout was found. The maker says of the weave file that it is compressed, holds weaves for jacquard and dobby looms, and has the shafts and the weave system. It can have separate weaves for the left and right edge.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Demo versions](https://www.arahne.si/software-demo)
- [ArahWeave 6.0 user's manual](https://archive.org/details/manualzilla-id-6154050)
- [ArahWeave](https://www.arahne.si/products/arahweave/)
- [TrID's list](https://mark0.net/soft-trid-deflist.html)
