---
id: pdf
name: "PDF"
also_known_as: []
kinds: ["vector"]
extensions: ["pdf"]
mime_types: ["application/pdf"]
platforms: []
developers: ["Adobe"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# PDF

A document format made by Adobe in 1993 that keeps text, vector drawings and pictures looking the same on any device. It is listed here because many image programs open or save it.

## How to recognise it

Begins with `%PDF-` and the version number, for example `%PDF-1.7`.

## Versions and variants

| Version | Date | What changed for pictures | Source |
|---|---|---|---|
| 1.0 | 1993 | text, pictures and links | [Wikipedia: History of PDF](https://en.wikipedia.org/wiki/History_of_PDF) |
| 1.1 | 1994 | device-independent colour | same |
| 1.2 | 1996 | Deflate compression | same |
| 1.3 | 2000 | ICC colour, masked pictures, smooth shading | same |
| 1.4 | 2001 | JBIG2 compression, transparency | same |
| 1.5 | 2003 | JPEG 2000 compression, layers | same |
| 1.7 | 2008 | published as ISO 32000-1 | same |
| 2.0 | 2017, revised 2020 | ISO 32000-2 | same |

There are also restricted kinds for special uses: PDF/A for archives, PDF/X for printing, PDF/E for engineering and PDF/UA for accessibility.

## What opens it

| Program | What it does |
|---|---|
| Pillow | writes |
| ImageMagick | writes; reads by calling Ghostscript |
| XnView | reads, if Ghostscript is installed |
| GDAL | reads, given Poppler, PoDoFo or PDFium; writes; made for maps with position data but opens others too |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PDF Association: ISO 32000-2, free download](https://pdfa.org/resource/iso-32000-2/)
- [Wikipedia: PDF](https://en.wikipedia.org/wiki/PDF), [History of PDF](https://en.wikipedia.org/wiki/History_of_PDF)

## Samples

None recorded yet.

## Original software

- Adobe Acrobat

## Related formats

- [PostScript](../p/postscript.md): the page language PDF grew out of

## Technical specification

A PDF file is a set of numbered objects, with a table at the end that says where each one starts. Pages are drawn by short programs of drawing commands. Pictures are separate objects with their own size, depth and colour space, and may be compressed as Deflate, run-length, fax, JPEG, JBIG2 or JPEG 2000 data. Files can be extended by adding to the end.

## Open questions and notes

- PDF is a page format first. This page covers it only as far as pictures go.

## Sources

- Date: <https://en.wikipedia.org/wiki/PDF>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 355 (needs Ghostscript)
- [gdal: `doc/source/drivers/raster/pdf.rst`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers/raster/pdf.rst)
