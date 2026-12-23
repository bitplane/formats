---
id: adobe-illustrator-artwork
name: "Adobe Illustrator Artwork"
also_known_as: []
kinds: ["vector"]
extensions: ["ai"]
mime_types: []
platforms: []
developers: ["Adobe"]
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: "Adobe Illustrator Artwork"
  pronom: ["fmt/565"]
  wikidata: []
  loc: []
  dexvert: ["adobeIllustrator"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# Adobe Illustrator Artwork

Adobe Illustrator Artwork (AI) is a proprietary vector graphics format used by the Adobe Illustrator program.

The original format of these files was known as "PGF", but it was later embedded in a [PDF](https://fileformats.archiveteam.org/wiki/PDF) wrapper for compatibility with that format, but includes AIPrivateData tags. The format is also related to [Encapsulated PostScript](../e/encapsulated-postscript.md) (EPS), and some versions of the file format are made to be compatible with that. Some forms of the file have multiple versions of the data embedded in it for multi-format compatibility.

## How to recognise it

Version 1-8 (EPSF)
Version 11(CS) - 16(CS6)
Version 17(CC)
Version 24 (2020)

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

Names other tools give it: `Adobe Illustrator graphics`, `Postscript :ai:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Adobe Illustrator | 16.0 | [fmt/565](https://pronom.nationalarchives.gov.uk/fmt/565) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | writes; reads with conditions |
| XnView | named in its format list, depth unknown |
| adobeIllustrator (run by dexvert, win7) | original program |
| canvas5 (run by dexvert, win7) | another old program |
| picturePublisher (run by dexvert, win7) | another old program |
| hiJaakExpress (run by dexvert, win7) | another old program |
| corelDRAW (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [1992 Adobe Illustrator file format specification](https://web.archive.org/web/19970114021419/<http://www2.adobe.com/supportservice/devrelations/PDFS/TN/5007.AI_Spec_v3.0_Draft.pdf)>
- [1998 Adobe Illustrator file format specification](https://web.archive.org/web/20010602222615/<http://partners.adobe.com/asn/developer/pdfs/tn/5007.AI7FileFormat.pdf)>

### More links

- [Adobe Illustrator Artwork](https://en.wikipedia.org/wiki/Adobe_Illustrator_Artwork)
- [Adobe Illustrator](https://en.wikipedia.org/wiki/Adobe_Illustrator)
- [Adobe Illustrator File Format Summary](https://www.fileformat.info/format/ai/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [The Adobe Illustrator Story](http://vimeo.com/95415863) (video)
- [Adobe Illustrator to HTML open-source script](http://ai2html.org/)
- [Illustrator 9 PDF Compatibility](https://web.archive.org/web/20000815075652/<http://www.adobe.com/products/illustrator/keyfeature12.html)>
- [Difference between an AI file and PDF](https://community.adobe.com/t5/illustrator-discussions/pdf-vs-ai/td-p/9710786)
- [Support for Type 1 fonts dropped in 2023](https://helpx.adobe.com/fonts/kb/postscript-type-1-fonts-end-of-support.html)

## Samples

- [dexvert samples: adobeIllustrator](https://sembiance.com/fileFormatSamples/image/adobeIllustrator/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- works through the PostScript or PDF part of the file

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Adobe_Illustrator_Artwork>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Adobe_Illustrator_Artwork), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 30
- [dexvert: `src/format/image/adobeIllustrator.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/adobeIllustrator.js)
- [im: `coders/pdf.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/pdf.c)
