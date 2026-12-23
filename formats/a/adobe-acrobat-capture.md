---
id: adobe-acrobat-capture
name: "Adobe Acrobat Capture"
also_known_as: []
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
opened_by: "nothing found"
status: researched
needs: ["specification", "samples", "reverse engineering"]
---

# Adobe Acrobat Capture

The working files of Adobe Acrobat Capture, which turned scanned paper into searchable PDF. A document file (`.acd`) holds the text and layout, and one or more `.aci` files hold the scanned pages.

## How to recognise it

Version 2 `.acd` files may begin `02 04 47 47 C9 00`. Version 3 `.acd` files are ZIP archives. `.aci` files are 1-bit [TIFF](../t/tiff.md) pictures.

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
| TIFF readers | should open the `.aci` page pictures, which the wiki says are ordinary TIFF files; not tested |

Nothing was found that opens the `.acd` document file.

## Documentation

- [Adobe's product page, 1996](https://web.archive.org/web/19961121193027/http://www.adobe.com/prodindex/capture/details.html) (what the program does, not the format)

## Samples

None recorded yet.

## Original software

- Acrobat Capture 3.0 demonstration CD (2000); Windows 32-bit; demo; the format owner's own
- Where: Adobe Acrobat Capture 3.0 Demonstration CD (2000) on archive.org

## Related formats

- [TIFF](../t/tiff.md): the format of the page pictures

## Technical specification

Not written yet.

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
