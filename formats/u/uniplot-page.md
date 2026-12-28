---
id: uniplot-page
name: "UniPlot page (IPW, IPZ)"
also_known_as: []
kinds: ["vector", "scientific or geospatial"]
extensions: ["ipw", "ipz"]
mime_types: []
platforms: ["Windows"]
developers: ["UniPlot Software"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "specification"]
---

# UniPlot page (IPW, IPZ)

Pages with graphs made with UniPlot, a program that draws and evaluates measured data.

## How to recognise it

No mark is known. UniPlot itself has a function, `IsFileIPW`, that tests a file and gives its version, for example 5000.

## Versions and variants

- `.ipw`: the plain file
- `.ipz`: the packed file, known to the test since UniPlot R2012

## What opens it

| Program | What it does |
|---|---|
| [UniPlot](https://www.uniplot.de/documents/en/src/functions/IsFileIPW.html) (closed) | the program itself |

## Documentation

- [IsFileIPW](https://www.uniplot.de/documents/en/src/functions/IsFileIPW.html): the test for the file
- [New in R2012](https://www.uniplot.de/documents/en/src/news/news-5400.html): packing, and a fault in it

## Samples

None recorded yet.

## Original software

- [UniPlot 3.21](https://web.archive.org/web/20010824234236/http://www.uniplot.de:80/bin/up321.exe), kept by the web archive in 2001
- [UniPlot 4.00](https://web.archive.org/web/20031211225115/http://www.uniplot.de:80/bin/up400.exe), kept in 2003
- [UniPlot Viewer](https://www.uniplot.com/viewer.html), free, on the maker's site; the download asks for a password from the maker

## Related formats

None known.

## Technical specification

Not described.

## Open questions and notes

- UniPlot packs an `.ipz` file when the document is closed. The makers warn that the versions R2012.0 to R2012.9 could lose data in such files.
- The file is divided into sectors; their size can be asked with the same function.

## Sources

- Date: no source
- [IsFileIPW](https://www.uniplot.de/documents/en/src/functions/IsFileIPW.html)
- [New in R2012](https://www.uniplot.de/documents/en/src/news/news-5400.html)
