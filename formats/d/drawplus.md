---
id: drawplus
name: "DrawPlus"
also_known_as: []
kinds: ["vector"]
extensions: ["dpp", "dpx", "dpa", "smf"]
mime_types: []
platforms: ["Windows"]
developers: ["Serif"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "DrawPlus"
  pronom: ["fmt/827", "fmt/852", "fmt/853", "fmt/1519", "fmt/1520", "fmt/1521", "fmt/1522", "fmt/1523", "fmt/1524", "fmt/1525", "fmt/1526", "fmt/1527", "fmt/1528"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["specification", "reverse engineering"]
---

# DrawPlus

Serif DrawPlus is a vector graphic program. DrawPlus X8 released in 2015 was the last version, replaced with the new [Affinity](../a/affinity.md) software. DrawPlus saves its documents as .DPP (Drawing) , .DPX (Template) or .DPA
(Animation) files (for Stopframe and Keyframe animation modes). (source: <https://web.archive.org/web/20100401014200/http://www.serif.com/community/pdfs/drawplusx2.pdf>) Drawplus X3 and above can also export into a Serif MetaFile (.SMF) format. (source: <http://support.serif.com/kb/a79/how-to-import-a-drawplus-drawing-into-pageplus.aspx>) (source: <https://web.archive.org/web/20090521035019/http://www.serif.com/community/pdfs/drawplusx3-uk.pdf>)

## How to recognise it

DrawPlus version 1, or Intro, file headers begin with "{ {Magic|V{DrawPlus Picture V1 DP} }"

DrawPlus version 2 file headers begin with "{ {Magic|V{DrawPlus Picture V2 DP} }" 

DrawPlus version 3-X2 files are based on the ["OLE2" document container format](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File). 

DrawPlus version X3 onward uses newer <SerifXML> file format. (source: <http://support.serif.com/kb/a104/faq-can-i-open-drawplus-file-an-older-version-the-product.aspx>)

Serif skipped DrawPlus X7 and went straight from X6 to X8. (source: <https://web.archive.org/web/20150404023825/http://www.serif.com/_media/img/drawplus/x8/new-features/drawplus-comparison--en.pdf>)

| Version | Extension | Year | Container | PRONOM |
|---|---|---|---|---|
| DrawPlus Generic | DPP |  | OLE | [fmt/1528](https://pronom.nationalarchives.gov.uk/fmt/1528) |
| DrawPlus 1 | DPP | 1993 | Binary |  |
| DrawPlus 2 | DPP | 1993 | Binary |  |
| DrawPlus 3 | DPP | 1996 | OLE | [fmt/827](https://pronom.nationalarchives.gov.uk/fmt/827) |
| DrawPlus 4 | DPP | 1998 | OLE | [fmt/852](https://pronom.nationalarchives.gov.uk/fmt/852) |
| DrawPlus 5 | DPP | 2000 | OLE | [fmt/853](https://pronom.nationalarchives.gov.uk/fmt/853) |
| DrawPlus 6 | DPP | 2001 | OLE | [fmt/1519](https://pronom.nationalarchives.gov.uk/fmt/1519) |
| DrawPlus 7 | DPP | 2003 | OLE | [fmt/1520](https://pronom.nationalarchives.gov.uk/fmt/1520) |
| DrawPlus 8 | DPP | 2006 | OLE | [fmt/1521](https://pronom.nationalarchives.gov.uk/fmt/1521) |
| DrawPlus 12 (X2) | DPP | 2007 | OLE | [fmt/1522](https://pronom.nationalarchives.gov.uk/fmt/1522) |
| DrawPlus X3 | DPP | 2009 | ZIP | [fmt/1523](https://pronom.nationalarchives.gov.uk/fmt/1523) |
| DrawPlus X4 | DPP | 2010 | ZIP | [fmt/1524](https://pronom.nationalarchives.gov.uk/fmt/1524) |
| DrawPlus X5 | DPP | 2011 | ZIP | [fmt/1525](https://pronom.nationalarchives.gov.uk/fmt/1525) |
| DrawPlus X6 | DPP | 2013 | ZIP | [fmt/1526](https://pronom.nationalarchives.gov.uk/fmt/1526) |
| DrawPlus X8 | DPP | 2015 | ZIP | [fmt/1527](https://pronom.nationalarchives.gov.uk/fmt/1527) |

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Serif DrawPlus Drawing | 3 | [fmt/827](https://pronom.nationalarchives.gov.uk/fmt/827) |
| Serif DrawPlus Drawing | 4 | [fmt/852](https://pronom.nationalarchives.gov.uk/fmt/852) |
| Serif DrawPlus Drawing | 5 | [fmt/853](https://pronom.nationalarchives.gov.uk/fmt/853) |

## What opens it

No open reader for the full picture was found. DrawPlus itself (Serif, Windows) reads and writes the format.

## Documentation

### More links

- [DrawPlus | Wikipedia](https://en.wikipedia.org/wiki/DrawPlus)
- [Serif DrawPlus 2.0 software](https://archive.org/details/Serif_DrawPlus_2.0_CD-ROM_Serif_Inc._1994)
- [DrawPlus X8 Legacy product](https://store.serif.com/buy/drawplus/)

## Samples

- [Sample v3 DPP](https://archive.org/download/Software_of_the_Month_Club_249_Software_Showcase_May_1998/Software_of_the_Month_Club_249_Software_Showcase_May_1998.iso/SPCOTH%2FDRAWP30%2FSERIF%2FDRAWP30%2FTEMPLATE%2FBACKGRND%2FFUNKY.DPP)
- [Sample Files](https://github.com/thorsted/pronom-research-week/tree/master/Serif/Samples/DrawPlus)

## Original software

- Serif DrawPlus, Windows; writes the format. On archive.org: [2.0](https://archive.org/details/Serif_DrawPlus_2.0_CD-ROM_Serif_Inc._1994) (1994), [3.0](https://archive.org/details/drawplus-30) (1997), [4.0](https://archive.org/details/drawplus-40) (1998), [X8](https://archive.org/details/esdpk-dpx-8-draw-plus-x-8-en-us) (2015)

## Related formats

- [Affinity Designer](../a/affinity.md): the program that replaced DrawPlus

## Technical specification

Not documented. Versions 1 and 2 are text-like files, versions 3 to X2 are Microsoft compound files, and X3 and later are ZIP files of XML parts such as `document.xml` and `brushes.xml` (TrID).

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 957](https://github.com/Hawkynt/PNGCrushCS/issues/957)
- `.smf` is also a module file of [Stoll's knitting programs](../s/stoll-create-files.md).

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DrawPlus>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DrawPlus), CC0
- <https://fileinfo.com/extension/dpp>
- <https://archive.org/details/esdpk-dpx-8-draw-plus-x-8-en-us>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Serif DrawPlus Picture/drawing)
