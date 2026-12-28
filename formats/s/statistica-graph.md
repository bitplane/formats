---
id: statistica-graph
name: "Statistica graph"
also_known_as: ["STG"]
kinds: ["vector"]
extensions: ["stg"]
mime_types: []
platforms: ["Windows"]
developers: ["StatSoft", "TIBCO"]
first_released: "<=1993"
date_basis: "sourced limit: samples dated 6 December 1993"
registry_ids:
  just_solve: "Statistica"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# Statistica graph

Graphs of Statistica, a program for statistics. The file keeps not only the picture but also the numbers behind it, so that you can go on working with the graph.

## How to recognise it

The file begins with `05 04 03 06 57 6B 00`. After it comes a 32-bit number, low byte first, that is the size of the file less 8. This was seen in five samples, three from version 4.5 and two from version 4 or 5. No description says so.

The title of the graph stands at offset 145 in four of the five, as plain text.

Graphs of version 6 and later may begin in another way. None was found to look at.

## Versions and variants

| Version of Statistica | Year |
|---|---|
| for DOS | 1991 |
| for the Macintosh | 1992 |
| 4.0 | 1993 |
| 4.3, for Windows | 1993 |
| 4.5 | 1994 |
| 5.0 | 1995 |
| 5.1 | 1996 |
| 5.5 | 1999 |
| 6.0 | 2001 |

Which of them was the first to write `.stg` isn't known. The samples below show that it was there with version 4.5.

## What opens it

| Program | What it does |
|---|---|
| Statistica (Windows, closed) | the program itself. The help of version 14.0 says that it opens and saves `.stg`. Whether it still reads the graphs of versions 4 and 5 isn't said |

## Documentation

- [Help of Statistica 14.0](https://docs.tibco.com/pub/stat/14.0.0/doc/html/UsersGuide/GUID-14EDAED6-4365-4748-A3AD-F6C5054C9543.html): what the file holds. It doesn't describe the bytes
- [Formats for saving graphs](https://docs.tibco.com/pub/stat/14.0.0/doc/html/UsersGuide/GUID-D3A7B9A8-DE82-47AD-96A2-ED2C45F28846.html) in the same help
- [The files of Statistica](http://fileformats.archiveteam.org/wiki/Statistica) at the Just Solve wiki

## Samples

- [BOXLAAG.STG](https://github.com/openpreserve/format-corpus/blob/be8d9e968cf857859ef2da032baaaa37252bd977/statistica/BOXLAAG.STG) and [RESID30.STG](https://github.com/openpreserve/format-corpus/blob/be8d9e968cf857859ef2da032baaaa37252bd977/statistica/RESID30.STG), from version 4 or 5, in the Open Preservation Foundation's collection. They are in the public domain
- [CATEGO_D.STG](https://archive.org/download/mathematics-and-statistics/%D0%9C%D0%B0%D1%82%D0%B5%D0%BC%D0%B0%D1%82%D0%B8%D0%BA%D0%B0%20%D0%B8%20%D1%81%D1%82%D0%B0%D1%82%D0%B8%D1%81%D1%82%D0%B8%D0%BA%D0%B0.iso/STATSTCA.45%2FEXAMPLES%2FCATEGO_D.STG), [ICONPLOT.STG](https://archive.org/download/mathematics-and-statistics/%D0%9C%D0%B0%D1%82%D0%B5%D0%BC%D0%B0%D1%82%D0%B8%D0%BA%D0%B0%20%D0%B8%20%D1%81%D1%82%D0%B0%D1%82%D0%B8%D1%81%D1%82%D0%B8%D0%BA%D0%B0.iso/STATSTCA.45%2FEXAMPLES%2FICONPLOT.STG), [MATRIX.STG](https://archive.org/download/mathematics-and-statistics/%D0%9C%D0%B0%D1%82%D0%B5%D0%BC%D0%B0%D1%82%D0%B8%D0%BA%D0%B0%20%D0%B8%20%D1%81%D1%82%D0%B0%D1%82%D0%B8%D1%81%D1%82%D0%B8%D0%BA%D0%B0.iso/STATSTCA.45%2FEXAMPLES%2FMATRIX.STG), [SURFACE.STG](https://archive.org/download/mathematics-and-statistics/%D0%9C%D0%B0%D1%82%D0%B5%D0%BC%D0%B0%D1%82%D0%B8%D0%BA%D0%B0%20%D0%B8%20%D1%81%D1%82%D0%B0%D1%82%D0%B8%D1%81%D1%82%D0%B8%D0%BA%D0%B0.iso/STATSTCA.45%2FEXAMPLES%2FSURFACE.STG) and [GRAPH5.STG](https://archive.org/download/mathematics-and-statistics/%D0%9C%D0%B0%D1%82%D0%B5%D0%BC%D0%B0%D1%82%D0%B8%D0%BA%D0%B0%20%D0%B8%20%D1%81%D1%82%D0%B0%D1%82%D0%B8%D1%81%D1%82%D0%B8%D0%BA%D0%B0.iso/STATSTCA.45%2FGRAPH5.STG), examples of version 4.5, on a [Russian CD of programs for statistics](https://archive.org/details/mathematics-and-statistics)

## Original software

- [Statistica 4.3](https://winworldpc.com/product/statistica) (1993) at WinWorld
- Statistica 4.02, 4.5 and 5.0 are on the [CD with the samples](https://archive.org/details/mathematics-and-statistics), of November 1996
- [Statistica 7](https://archive.org/details/statistica7) at the Internet Archive
- [Statistica 12.5](https://archive.org/details/stat-soft-statistica-12.5.192.7) at the Internet Archive

They were not opened for this page.

## Related formats

None known.

## Technical specification

By the help, `.stg` is the program's own graph format. Besides the picture it stores everything needed to change the graph later or to analyse it further: the data in it, links to data, fitted equations, graphs and artwork put into it, and links to such parts.

Beyond the first bytes nothing is known about the layout. Whether the graphs of version 4 and of version 14 are the same format isn't known.

## Open questions and notes

None recorded yet.

## Sources

- [Examples of Statistica 4.5](https://archive.org/details/mathematics-and-statistics) on a CD of 1996: the date and the first bytes
- [Samples of the Open Preservation Foundation](https://github.com/openpreserve/format-corpus/tree/be8d9e968cf857859ef2da032baaaa37252bd977/statistica): the first bytes
- [Statistica](https://en.wikipedia.org/wiki/Statistica) in the English Wikipedia: years of the versions, but for 4.3
- [Statistica 4.x](https://winworldpc.com/product/statistica) at WinWorld: 4.3
- [Statistica](http://fileformats.archiveteam.org/wiki/Statistica) at the Just Solve wiki
- [Drag and drop](https://docs.tibco.com/pub/stat/14.0.0/doc/html/UsersGuide/GUID-171787E0-3E81-4F5F-BEF2-34145C38C7DD.html), help of Statistica 14.0: it opens `.stg`
- [Help of Statistica 14.0](https://docs.tibco.com/pub/stat/14.0.0/doc/html/UsersGuide/GUID-14EDAED6-4365-4748-A3AD-F6C5054C9543.html)
