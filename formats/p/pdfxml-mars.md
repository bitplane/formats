---
id: pdfxml-mars
name: "PDFXML (Mars)"
also_known_as: ["Adobe Mars"]
kinds: ["document, catalogue or container"]
extensions: ["mars", "pdfxml"]
mime_types: ["application/vnd.adobe.x-mars", "application/vnd.adobe.pdfxml"]
platforms: ["Windows", "macOS"]
developers: ["Adobe"]
first_released: "2006"
date_basis: "sourced"
registry_ids:
  just_solve: "PDFXML"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "original software", "specification"]
---

# PDFXML (Mars)

Adobe's trial of PDF written as XML. Each page is an SVG drawing, and pictures and fonts are separate files, all in one ZIP archive. A plug-in for Acrobat made it. The project began in 2006 and closed in 2011.

## How to recognise it

A ZIP archive with `mimetype` as its first file and `backbone.xml` at the top. `mimetype` holds one of the MIME types above.

## Versions and variants

The project was called Mars at first, with the ending `.mars`. Later it became PDFXML, with `.pdfxml`. The newer plug-in still opened `.mars` files. The format was never fixed: Adobe warned that it could change until the end of the trial ([release notes](https://web.archive.org/web/20081219232949/http://labs.adobe.com/technologies/mars/releasenotes.html)).

## What opens it

| Program | What it does |
|---|---|
| Acrobat Professional 8.1 or 9 with Adobe's plug-in (Windows, Mac) | wrote and opened the files. The plug-in is no longer offered |
| Adobe Reader 8.1 or 9 with the plug-in | opened them |

Any ZIP program can unpack the file. The drawings and pictures in it are in common formats.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Matthew Hardy: The Mars Project — PDF in XML](http://csis.pace.edu/~marchese/CS835/Student_Readings/p161-hardy.pdf), a paper by Adobe
- [Just Solve wiki: PDFXML](http://fileformats.archiveteam.org/wiki/PDFXML), with a list of the files in one archive
- Adobe Labs, copies in the web archive: [release notes](https://web.archive.org/web/20081219232949/http://labs.adobe.com/technologies/mars/releasenotes.html), [questions and answers](https://web.archive.org/web/20081220080832/http://labs.adobe.com/technologies/mars/faq.html)

## Samples

None recorded yet.

## Original software

No copy was found. The plug-in needs Acrobat or Adobe Reader 8.1 or 9. Adobe's pages about it are in the web archive, but the installers and example programs they link are not:

- [Project page](https://web.archive.org/web/20081219091623/http://labs.adobe.com/technologies/mars/), [release notes](https://web.archive.org/web/20081219232949/http://labs.adobe.com/technologies/mars/releasenotes.html) of 15 September 2008 and [questions and answers](https://web.archive.org/web/20081220080832/http://labs.adobe.com/technologies/mars/faq.html)
- [Example programs](https://web.archive.org/web/20081219231004/http://labs.adobe.com/technologies/mars/samples.html), which list a "PDFXML Inspector" that shows the parts of a file
- [Page of the first version](https://web.archive.org/web/20081219221305/http://labs.adobe.com/downloads/mars.html) of December 2006: files `mars_acrobat8_plugin_120606.dmg` and `.msi`

## Related formats

- [PDF](../p/pdf.md): the format it stands for
- [JPEG 2000 codestream](../j/jpeg-2000-codestream.md): one of the kinds of picture inside

## Technical specification

From Adobe's paper and the wiki. The full specification and its schemas were published, but the copies in the web archive are cut short. They hold only the first 131 kB of 1.6 to 3.9 MB, and PDF programs can't open them.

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

- The specification's files were `mars_p2_spec_062407.pdf`, `mars_p2_reference_111207.pdf` and `mars_p2_devguide_111207.pdf`. A full copy would answer most questions.
- An Adobe employee wrote in [a forum](https://acrobatusers.com/forum/general-acrobat-topics/what-happened-mars) in June 2008 that Acrobat 9 has some support for Mars. What it can do was not said.

## Sources

- Dates, endings, MIME types, list of files: [Just Solve wiki: PDFXML](http://fileformats.archiveteam.org/wiki/PDFXML)
- [Matthew Hardy: The Mars Project — PDF in XML](http://csis.pace.edu/~marchese/CS835/Student_Readings/p161-hardy.pdf)
- Adobe Labs: [release notes](https://web.archive.org/web/20081219232949/http://labs.adobe.com/technologies/mars/releasenotes.html), [questions and answers](https://web.archive.org/web/20081220080832/http://labs.adobe.com/technologies/mars/faq.html), [first version](https://web.archive.org/web/20081219221305/http://labs.adobe.com/downloads/mars.html)
- [Forum of Acrobat users](https://acrobatusers.com/forum/general-acrobat-topics/what-happened-mars)
