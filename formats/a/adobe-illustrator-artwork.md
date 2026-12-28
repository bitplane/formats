---
id: adobe-illustrator-artwork
name: "Adobe Illustrator Artwork"
also_known_as: []
kinds: ["vector"]
extensions: ["ai"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Adobe"]
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: "Adobe Illustrator Artwork"
  pronom: ["fmt/565", "x-fmt/20", "fmt/417", "fmt/418", "fmt/419", "fmt/420", "fmt/421", "fmt/422", "fmt/423", "fmt/557", "fmt/558", "fmt/559", "fmt/560", "fmt/561", "fmt/562", "fmt/563", "fmt/564", "fmt/1862", "fmt/1863", "fmt/1864"]
  wikidata: []
  loc: []
  dexvert: ["adobeIllustrator"]
opened_by: "library"
status: researched
needs: []
---

# Adobe Illustrator Artwork

The drawing format of Adobe Illustrator. It has been through two main forms: PostScript text up to version 8, and since version 9 a PDF file with Illustrator's own data stored inside it. That private data holds everything the program knows about the drawing, while the PDF part is there so other programs can show it.

## How to recognise it

Files up to version 8 are PostScript and begin `%!PS-`. Files from version 9 on are PDF files. The extension is `.ai`.

Names other tools give it: `Adobe Illustrator graphics`, `Postscript :ai:`.

## Versions and variants

From the ArchiveTeam wiki. "AI5" is the version number the file itself gives.

| Version | AI5 | Ext. | Year | PDF Version | PRONOM |
|---|---|---|---|---|---|
| 1.0 / 1.1 |  | .ai | 1987 |  | [x-fmt/20](https://pronom.nationalarchives.gov.uk/x-fmt/20) |
| 88 |  | .ai | 1988 |  | [fmt/417](https://pronom.nationalarchives.gov.uk/fmt/417) |
| 3.0 / 3.2 |  | .ai | 1990 |  | [fmt/418](https://pronom.nationalarchives.gov.uk/fmt/418) |
| 4.0 |  | .ai | 1992 |  | [fmt/419](https://pronom.nationalarchives.gov.uk/fmt/419) |
| 5.0 / 5.5 | 1.1, 1.2, 2.5 | .ai | 1993 |  | [fmt/420](https://pronom.nationalarchives.gov.uk/fmt/420) |
| Japan |  | .ai |  |  | [fmt/421](https://pronom.nationalarchives.gov.uk/fmt/421) |
| 6.0 | 2.0, 2.1 | .ai | 1996 |  | [fmt/422](https://pronom.nationalarchives.gov.uk/fmt/422) |
| 7.0 | 3 | .ai | 1997 |  | [fmt/423](https://pronom.nationalarchives.gov.uk/fmt/423) |
| 8.0 | 4 | .ai | 1998 |  | [fmt/557](https://pronom.nationalarchives.gov.uk/fmt/557) |
| 9.0 | 5 | .ai, .pdf | 2000 | 1.4 | [fmt/558](https://pronom.nationalarchives.gov.uk/fmt/558) |
| 10.0 | 6 | .ai, .pdf | 2001 | 1.4 | [fmt/559](https://pronom.nationalarchives.gov.uk/fmt/559) |
| 11.0 | 7 | .ai, .pdf | 2003 | 1.4 | [fmt/560](https://pronom.nationalarchives.gov.uk/fmt/560) |
| 12.0 | 8 | .ai, .pdf | 2005 | 1.4 | [fmt/561](https://pronom.nationalarchives.gov.uk/fmt/561) |
| 13.0 | 9 | .ai, .pdf | 2007 | 1.5 | [fmt/562](https://pronom.nationalarchives.gov.uk/fmt/562) |
| 14.0 | 10 | .ai, .pdf | 2008 | 1.5 | [fmt/563](https://pronom.nationalarchives.gov.uk/fmt/563) |
| 15.0 | 11 | .ai, .pdf | 2010 | 1.5 | [fmt/564](https://pronom.nationalarchives.gov.uk/fmt/564) |
| 16.0 | 12 | .ai, .pdf | 2012 | 1.5 | [fmt/565](https://pronom.nationalarchives.gov.uk/fmt/565) |
| 17.0 | 13 | .ai, .pdf | 2013 | 1.5 | [fmt/1862](https://pronom.nationalarchives.gov.uk/fmt/1862) |
| 18.0 | 13 | .ai, .pdf | 2014 | 1.5 | [fmt/1862](https://pronom.nationalarchives.gov.uk/fmt/1862) |
| 19.0 | 13 | .ai, .pdf | 2015 | 1.5 | [fmt/1862](https://pronom.nationalarchives.gov.uk/fmt/1862) |
| 20.0 | 13 | .ai, .pdf | 2016 | 1.5 | [fmt/1862](https://pronom.nationalarchives.gov.uk/fmt/1862) |
| 21.0 | 13 | .ai, .pdf | 2016 | 1.5 | [fmt/1862](https://pronom.nationalarchives.gov.uk/fmt/1862) |
| 22.0 | 13 | .ai, .pdf | 2017 | 1.5 | [fmt/1862](https://pronom.nationalarchives.gov.uk/fmt/1862) |
| 23.0 | 13 | .ai, .pdf | 2018 | 1.5 | [fmt/1862](https://pronom.nationalarchives.gov.uk/fmt/1862) |
| 24.0 | 14 | .ai, .pdf | 2019 | 1.5 | [fmt/1863](https://pronom.nationalarchives.gov.uk/fmt/1863) |
| 24.2 | 14 | .ai, .pdf | 2020 | 1.6 | [fmt/1864](https://pronom.nationalarchives.gov.uk/fmt/1864) |
| 25.0 | 14 | .ai, .pdf | 2020 | 1.6 | [fmt/1864](https://pronom.nationalarchives.gov.uk/fmt/1864) |
| 26.0 | 14 | .ai, .pdf | 2021 | 1.6 | [fmt/1864](https://pronom.nationalarchives.gov.uk/fmt/1864) |
| 27.0 | 14 | .ai, .pdf | 2022 | 1.6 | [fmt/1864](https://pronom.nationalarchives.gov.uk/fmt/1864) |

Version 9 changed the form of the file from PostScript to PDF.

## What opens it

| Program | What it does |
|---|---|
| Adobe Illustrator (closed) | the original program; reads and writes |
| ImageMagick | reads the PDF part, through its PDF reader, and writes PDF under the name AI |
| XnView | named in its format list, depth unknown |
| Canvas 5, Picture Publisher, HiJaak Express, CorelDRAW (closed, old) | open older files; dexvert runs them |

Programs that open AI files without Adobe's software read the PostScript or PDF part. No open reader for the private data was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [1992 Adobe Illustrator file format specification](https://web.archive.org/web/19970114021419/http://www2.adobe.com/supportservice/devrelations/PDFS/TN/5007.AI_Spec_v3.0_Draft.pdf)
- [1998 Adobe Illustrator file format specification](https://web.archive.org/web/20010602222615/http://partners.adobe.com/asn/developer/pdfs/tn/5007.AI7FileFormat.pdf)

### More links

- [Adobe Illustrator Artwork](https://en.wikipedia.org/wiki/Adobe_Illustrator_Artwork)
- [Adobe Illustrator](https://en.wikipedia.org/wiki/Adobe_Illustrator)
- [Adobe Illustrator File Format Summary](https://www.fileformat.info/format/ai/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [The Adobe Illustrator Story](http://vimeo.com/95415863) (video)
- [Adobe Illustrator to HTML open-source script](http://ai2html.org/)
- [Illustrator 9 PDF Compatibility](https://web.archive.org/web/20000815075652/http://www.adobe.com/products/illustrator/keyfeature12.html)
- [Difference between an AI file and PDF](https://community.adobe.com/t5/illustrator-discussions/pdf-vs-ai/td-p/9710786)
- [Support for Type 1 fonts dropped in 2023](https://helpx.adobe.com/fonts/kb/postscript-type-1-fonts-end-of-support.html)
- [AI.PS](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FADOBEILL%2FAI.PS): Adobe's description, as PostScript, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [dexvert samples: adobeIllustrator](https://sembiance.com/fileFormatSamples/image/adobeIllustrator/)

## Original software

None recorded yet.

## Related formats

- [Encapsulated PostScript](../e/encapsulated-postscript.md): the older files are a form of it
- PDF: wraps the files since version 9
- [Adobe Illustrator Exchange](../a/adobe-illustrator-exchange.md): a different format by Esri, in spite of the name
- [Adobe Swatch Exchange](../a/adobe-swatch-exchange.md): palettes shared with other programs of Adobe

## Technical specification

**Up to version 8**, from Adobe's Technical Note 5007: the file is a PostScript program that follows Adobe's structuring comments. It has a prolog, with the definitions other programs need to print it, and a script, with the drawing itself. Adobe published this for version 3 in 1992 and version 7 in 1998.

**From version 9**: a PDF file. It also holds a complete copy of the drawing in Illustrator's own form, called PGF, in entries marked `AIPrivateData`. Adobe staff say this part is not an open format. A user who took it apart reports that it is packed with zlib or, in newer versions, zstd. Turning off compression when saving leaves the drawing commands readable.

## Open questions and notes

- PGF here is not [Progressive Graphics File](../p/pgf-progressive-graphics-file.md).
- An `.ai` file saved without "PDF compatible" content may show little or nothing in other programs; this was not checked.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Adobe_Illustrator_Artwork>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Adobe_Illustrator_Artwork), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 30
- [dexvert: `src/format/image/adobeIllustrator.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/adobeIllustrator.js)
- [im: `coders/pdf.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/pdf.c)
- [Adobe Technical Note 5007, version 3.0 draft, 28 October 1992](https://web.archive.org/web/19970114021419/http://www2.adobe.com/supportservice/devrelations/PDFS/TN/5007.AI_Spec_v3.0_Draft.pdf)
- [Adobe Technical Note 5007 for version 7](https://web.archive.org/web/20010602222615/http://partners.adobe.com/asn/developer/pdfs/tn/5007.AI7FileFormat.pdf)
- [Wikipedia: Adobe Illustrator Artwork](https://en.wikipedia.org/wiki/Adobe_Illustrator_Artwork)
- [Adobe community: how an AI file is stored](https://community.adobe.com/questions-652/where-is-a-rectangle-path-with-stroke-fill-none-stored-in-ai-file-s-internal-structure-816566)
- [TrID definitions](https://mark0.net/soft-trid-e.html)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
