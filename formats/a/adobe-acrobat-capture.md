---
id: adobe-acrobat-capture
name: "Adobe Acrobat Capture"
also_known_as: ["Acrobat Capture Document", "Adobe Capture Document"]
kinds: ["document, catalogue or container"]
extensions: ["acd", "aci"]
mime_types: []
platforms: ["Windows"]
developers: ["Adobe"]
first_released: "1995"
date_basis: "sourced"
registry_ids:
  just_solve: "Adobe Acrobat Capture"
  pronom: ["x-fmt/217"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "reverse engineering", "software that opens it"]
---

# Adobe Acrobat Capture

The working files of Adobe Acrobat Capture, which turned scanned paper into searchable PDF. A document file (`.acd`) holds the text and layout, and one or more `.aci` files hold the scanned pages.

## How to recognise it

Version 2 `.acd` files may begin `02 04 47 47 C9 00`. Version 3 `.acd` files are ZIP archives. The first file inside is `FILES.LST`, which begins with the text `[ACD1]`. `.aci` files are 1-bit [TIFF](../t/tiff.md) pictures.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | 1995 |  | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Adobe_Acrobat_Capture) |
| 2.0 | not found | `.acd` is a binary file next to `.aci` pictures | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Adobe_Acrobat_Capture) |
| 3.0 | 2000 or 2001 | `.acd` is a ZIP archive holding ACD, ACP and FILES.LST | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Adobe_Acrobat_Capture), [Adobe, 2010](https://web.archive.org/web/20101028083711/http://www.adobe.com/products/acrcapture/index.html) |

Adobe stopped selling it in 2010. PRONOM lists the document file as [x-fmt/217](https://pronom.nationalarchives.gov.uk/x-fmt/217).

## What opens it

| Program | What it does |
|---|---|
| Adobe Acrobat Capture (Windows) | the program itself. It needs a hardware key to work on scans |
| TIFF readers | open the `.aci` page pictures. Tyler Thorsted found one to be an ordinary TIFF file with CCITT packing |

Nothing was found that opens the `.acd` document file.

## Documentation

- [Adobe's product page, 1996](https://web.archive.org/web/19961121193027/http://www.adobe.com/prodindex/capture/details.html) (what the program does, not the format)
- [Tyler Thorsted: Adobe Acrobat Capture](https://preservation.tylerthorsted.com/2023/11/17/adobe-acrobat-capture/), a look at files of versions 2 and 3
- [User guide of version 3.0](https://archive.org/download/Adobe_Acrobat_Capture_3.0_Demonstration_CD_SST082-12-00_2000/Adobe%20Acrobat%20Capture%203.0%20Demonstration%20CD%20%28SST082-12-00%29%282000%29.iso/Documentation%2FUserGuide.pdf) (PDF), on the demonstration disc. `Documentation` there also has an SDK reference guide.

## Samples

- [Samples by Tyler Thorsted](https://github.com/thorsted/PRONOM_Research/tree/1da3769e7a1c3596b0746edbaa9e67a271b8fd28/Submissions/Adobe%20Capture%20Document/Samples): `contract.acd` and `Report.acd` of version 2 with their four `.aci` files, `Contract.acd` and `Wharton.acd` of version 3 with PDF files

## Original software

- [Acrobat Capture 3.0 Demonstration CD](https://archive.org/details/Adobe_Acrobat_Capture_3.0_Demonstration_CD_SST082-12-00_2000), of November 2000, disc image. It holds the manuals, four product demonstrations and sample output in PDF and HTML, but no `.acd` file.

The program itself was not found. The disc was not opened for this page.

## Related formats

- [TIFF](../t/tiff.md): the format of the page pictures

## Technical specification

What the ArchiveTeam wiki says:

### File Information

Scanned images processed through Adobe Acrobat Capture software would use the intermediary ACD (Adobe Capture Document) (source: <https://archive.org/details/adobefaqadobesmo00adob/page/60/mode/2up>) format to store all the document information. This would be linked to one or more ACI bitmapped image files which are 1-bit [TIFF](../t/tiff.md) images.

#### Format Information

Version 2
- ACD files may contain the header `02 04 47 47 C9 00` and reference the bitmap ACI files.
- ACI files are [TIFF](../t/tiff.md) images.

Version 3
- ACD files are [ZIP](https://fileformats.archiveteam.org/wiki/ZIP) archives which contain ACD, ACP, and FILES.LST files.

## Open questions and notes

- Adobe's page says version 3 was released in 2001; the demonstration CD on archive.org is dated 2000.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Adobe_Acrobat_Capture>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Adobe_Acrobat_Capture), CC0
- <https://archive.org/details/Adobe_Acrobat_Capture_3.0_Demonstration_CD_SST082-12-00_2000>
- <https://pronom.nationalarchives.gov.uk/x-fmt/217>
- [Adobe: Acrobat Capture 3 discontinued](https://web.archive.org/web/20101028083711/http://www.adobe.com/products/acrcapture/index.html)
- [Tyler Thorsted: Adobe Acrobat Capture](https://preservation.tylerthorsted.com/2023/11/17/adobe-acrobat-capture/) and [his signatures](https://github.com/thorsted/PRONOM_Research/tree/1da3769e7a1c3596b0746edbaa9e67a271b8fd28/Submissions/Adobe%20Capture%20Document)
