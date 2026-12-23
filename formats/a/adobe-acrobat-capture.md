---
id: adobe-acrobat-capture
name: "Adobe Acrobat Capture"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["acd", "aci"]
mime_types: []
platforms: []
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
status: draft
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# Adobe Acrobat Capture

Adobe Acrobat Capture was an early scanning/OCR software for converting scanned images into searchable [PDF](https://fileformats.archiveteam.org/wiki/PDF) as part of their ePaper solutions. (source: <https://en.wikipedia.org/wiki/Adobe_Acrobat#Discontinued_services)> (source: <https://web.archive.org/web/19961121193027/http://www.adobe.com/prodindex/capture/details.html)> (source: <https://archive.org/details/Adobe_Acrobat_Capture_3.0_Demonstration_CD_SST082-12-00_2000)> Adobe released Versions 1.0, 2.0 and 3.0 before discontinuing the software in 2010. (source: <https://web.archive.org/web/20101028083711/http://www.adobe.com/products/acrcapture/index.html)>

## How to recognise it

Not recorded yet.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Adobe ACD | not given | [x-fmt/217](https://pronom.nationalarchives.gov.uk/x-fmt/217) |

## What opens it

No open reader for the full picture was found.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- Acrobat Capture 3.0 demonstration CD (2000); Windows 32-bit; demo; the format owner's own
- Where: Adobe Acrobat Capture 3.0 Demonstration CD (SST082 12 00)(2000) on archive.org; 3.0 demonstration CD on archive.org
- Best starting point available: only a viewer or converter
- Remark: whether the demo saves is not stated

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### File Information

Scanned images processed through Adobe Acrobat Capture software would use the intermediary ACD (Adobe Capture Document) (source: <https://archive.org/details/adobefaqadobesmo00adob/page/60/mode/2up)> format to store all the document information. This would be linked to one or more ACI bitmapped image files which are 1-bit [TIFF](../t/tiff.md) images.

#### Format Information

Version 2
- ACD files may contain the header `02 04 47 47 C9 00` and reference the bitmap ACI files.
- ACI files are [TIFF](../t/tiff.md) images.

Version 3
- ACD files are [ZIP](https://fileformats.archiveteam.org/wiki/ZIP) archives which contain ACD, ACP, and FILES.LST files.

## Open questions and notes

- ACD must be accompanied by ACI bitmap image files
- the scans are in those

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Adobe_Acrobat_Capture>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Adobe_Acrobat_Capture), CC0
- <https://archive.org/details/Adobe_Acrobat_Capture_3.0_Demonstration_CD_SST082-12-00_2000>
- <https://pronom.nationalarchives.gov.uk/x-fmt/217>
