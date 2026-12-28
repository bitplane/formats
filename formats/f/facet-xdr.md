---
id: facet-xdr
name: "Facet XDR"
also_known_as: ["Facet"]
kinds: ["scientific or geospatial", "3D model or scene"]
extensions: ["xdr"]
mime_types: []
platforms: []
developers: ["Facet Decision Systems"]
first_released: "<=2019"
date_basis: "sourced limit: the documentation of FME 2019.1 describes it, [Safe Software](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/facet/facet.htm)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "original software", "specification"]
---

# Facet XDR

The data files of the programs by Facet Decision Systems. A file describes itself: it begins with a signature that tells how the rest is built. It can hold lines, points, areas and text in two or three dimensions, with a table of values for them.

## How to recognise it

By the ending and by the signature at the start. How the signature is written is not said in the source we opened.

## Versions and variants

There is a text form and a binary form. The binary form is called XDR.

## What opens it

| Program | What it does |
|---|---|
| FME (Safe Software) | reads and writes the binary form |

No program with public source that reads these files was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Safe Software: Facet XDR reader and writer](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/facet/facet.htm)

## Samples

None recorded yet.

## Original software

- [Cause&Effect](https://web.archive.org/web/20020318025356/http://www.facet.com:80/software/ce.html), by Facet Decision Systems of Vancouver, Canada: the maker's page of 2002. It handled large amounts of data for maps and planning. A [brochure of 1998](https://web.archive.org/web/19980523174847/http://www.facet.com:80/download/FacetCB.pdf) also names FrameWorks and FastTracks. Neither text speaks of file formats. No copy was found; the demos on the maker's site are not in the web archive

## Related formats

None known.

## Technical specification

A file has two parts:

| Part | Contents |
|---|---|
| signature | the structure of the data that follow |
| data | coordinates, values or methods, as the signature says |

Structures can contain simple values, methods and further structures, to any depth. FME treats nine structures in a special way. Everything else it reads as a "database".

| Structure | Contents |
|---|---|
| text | labels |
| text and attributes | labels, each with values |
| geometry | points, lines or areas in single precision |
| double geometry | the same in double precision |
| geometry and attributes | first all shapes in single precision, then the values for each |
| double geometry and attributes | the same in double precision |
| interleaved geometry and attributes | shapes in single precision, each together with its values |
| interleaved double geometry and attributes | the same in double precision |
| database | values only, without coordinates |

## Open questions and notes

- XDR is also the name of a general standard for writing numbers in files. That the binary form follows it is likely from the name, but the source doesn't say so.
- No second description was found. We searched the web once.

## Sources

- [Safe Software: Facet XDR reader and writer](https://docs.safe.com/fme/2019.1/html/FME_Desktop_Documentation/FME_ReadersWriters/facet/facet.htm)
- Facet Decision Systems: [Cause&Effect](https://web.archive.org/web/20020318025356/http://www.facet.com:80/software/ce.html), 2002, and [brochure of 1998](https://web.archive.org/web/19980523174847/http://www.facet.com:80/download/FacetCB.pdf)
