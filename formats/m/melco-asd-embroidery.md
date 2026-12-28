---
id: melco-asd-embroidery
name: "Melco Auto Send Design (ASD)"
also_known_as: ["ASD", "Auto Send Design"]
kinds: ["vector"]
extensions: ["asd"]
mime_types: []
platforms: ["Windows"]
developers: ["Melco"]
first_released: "<=1996"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "samples", "original software", "reverse engineering"]
---

# Melco Auto Send Design (ASD)

A file that Melco's programs EDS III and EDS EZ make by themselves when they send a design to an embroidery machine. It holds the design and extra instructions that help the machine go on sewing after a power failure. Old ones could be deleted.

## How to recognise it

Only the ending is known, and the folder: `EDS3\ASD` or `EDSEZ\ASD`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| EDS III and EDS EZ (Melco) | write the files, and can send them to a machine again |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [EDS III 3.0 user manual](https://melco-service.com/docs/legacy/110283B.PDF) (Melco, 1996), page 4-10; [copy on archive.org](https://archive.org/details/manualzilla-id-5849389)
- [EDS III basic operations](https://melco-service.com/docs/legacy/11503a.pdf) (Melco, 1998), the same text; [copy](https://archive.org/details/manualzilla-id-5710636)
- [EDS EZ manual](https://melco-service.com/docs/legacy/10268b.pdf) (Melco), page 6-5; [copy](https://archive.org/details/manualzilla-id-5778910)

One search found no layout and no open reader.

## Samples

None recorded yet.

## Original software

Melco EDS III and EDS EZ, for Windows 3.x and 95. No full copy was found.

- An update is kept in the web archive: [EDS III Service Pack 2, disk 1](http://web.archive.org/web/20060524040225/http://www.melco-service.com/Downloads/edsiiisp2/SP2_Dsk1.exe) (1.4 MB) and [disk 2](http://web.archive.org/web/20060524040305/http://www.melco-service.com/Downloads/edsiiisp2/SP2_Dsk2.exe) (0.4 MB). It is from the maker's [page of downloads](http://web.archive.org/web/20040804194504/http://www.melco-service.com:80/downloads.htm) of 2004.
- Manuals of all versions are on Melco's [EDS page](https://melco-service.com/eds.html).

None of the programs was opened for this page.

## Related formats

- [Melco OFM project](../m/melco-ofm-embroidery.md): the design file of Melco's DesignShop and of EDS IV.
- Lists of endings give `.asd` to a program called Origins as well. A [table of embroidery formats](https://mibordadora.blogspot.com/2021/04/formatos-de-archivo-para-maquinas-de.html) (Spanish) gives it to "Autodigitizing" and names `.pxp` for Origins. Whether these are other formats isn't known.

## Technical specification

No description of the layout was found. The manuals only say that the design data and the instructions for going on are both in the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://melco-service.com/docs/legacy/110283B.PDF> (copyright 1996)
- [EDS III 3.0 user manual](https://melco-service.com/docs/legacy/110283B.PDF)
- [EDS III basic operations](https://melco-service.com/docs/legacy/11503a.pdf)
- [EDS EZ manual](https://melco-service.com/docs/legacy/10268b.pdf)
- [Melco: EDS legacy support](https://melco-service.com/eds.html)
- [Melco's downloads in 2004](http://web.archive.org/web/20040804194504/http://www.melco-service.com:80/downloads.htm)
