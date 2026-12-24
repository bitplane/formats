---
id: pdfxml-mars
name: "PDFXML (Mars)"
also_known_as: ["Adobe Mars"]
kinds: ["document, catalogue or container"]
extensions: ["mars", "pdfxml"]
mime_types: ["application/vnd.adobe.x-mars", "application/vnd.adobe.pdfxml"]
platforms: []
developers: ["Adobe"]
first_released: "2006"
date_basis: "sourced"
registry_ids:
  just_solve: "PDFXML"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "original software", "specification"]
---

# PDFXML (Mars)

Adobe's trial of PDF written as XML. Each page is an SVG drawing, and pictures and fonts are separate files, all in one ZIP archive. A plug-in for Acrobat made it. The project began in 2006 and closed in 2011.

## How to recognise it

A ZIP archive with `mimetype` as its first file and `backbone.xml` at the top. `mimetype` holds one of the MIME types above.

## Versions and variants

The project was called Mars at first, with the ending `.mars`. Later it became PDFXML, with `.pdfxml`.

## What opens it

| Program | What it does |
|---|---|
| Acrobat with Adobe's plug-in | the closed programs. The plug-in is no longer offered |

Any ZIP program can unpack the file. The drawings and pictures in it are in common formats.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Matthew Hardy: The Mars Project — PDF in XML](http://csis.pace.edu/~marchese/CS835/Student_Readings/p161-hardy.pdf), a paper by Adobe
- [Just Solve wiki: PDFXML](http://fileformats.archiveteam.org/wiki/PDFXML), with a list of the files in one archive

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PDF](../p/pdf.md): the format it stands for
- [JPEG 2000 codestream](../j/jpeg-2000-codestream.md): one of the kinds of picture inside

## Technical specification

From Adobe's paper and the wiki. The full specification and its schemas were published, but the copies in the web archive are cut short, according to the wiki.

The archive is an ordinary ZIP file with three rules: `mimetype` comes first, `backbone.xml` must exist, and `META-INF/container.xml` describes links between parts if there are any. Other names are free. These are the usual ones:

| File | Content |
|---|---|
| `backbone.xml` | the start: a link to every page with its size, and links to bookmarks and other parts |
| `page/0/info.xml` | first page: crop box, turn, links to its drawing and its notes |
| `page/0/pg.svg` | the drawing |
| `page/0/pg.svg.ann` | notes added by readers |
| `page/0/pg.can` | seen in a list of files. Its meaning is not given |
| `bookmarks.xml` | bookmarks |
| `color/cs-0.icc` | a colour profile |
| `form/form_data.xfdf` | what was filled in on a form |

**Drawings** use a part of SVG Tiny. Style sheets, scripts, animation and `textPath` are left out. Adobe added its own elements for transparency, shading and other features of PDF. In SVG the origin is the upper left corner and y goes down, while in PDF y goes up from the lower left.

**Pictures** are PNG, JPEG, JPEG 2000 or JBIG2 files. Fonts are OpenType files.

## Open questions and notes

None recorded yet.

## Sources

- Dates, endings, MIME types, list of files: [Just Solve wiki: PDFXML](http://fileformats.archiveteam.org/wiki/PDFXML)
- [Matthew Hardy: The Mars Project — PDF in XML](http://csis.pace.edu/~marchese/CS835/Student_Readings/p161-hardy.pdf)
