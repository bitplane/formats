---
id: bef
name: "BEF"
also_known_as: ["Unified Color BEF"]
kinds: ["raster"]
extensions: ["bef"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Unified Color Technologies"]
first_released: "2009"
date_basis: "sourced"
registry_ids:
  just_solve: "BEF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["versions", "specification", "samples", "original software", "reverse engineering"]
---

# BEF

BEF is a proprietary raster graphics format developed by a company called Unified Color Technologies. It supports high dynamic range images. Except for some brochures, there is very little public information available about it.

It was the own format of the company's programs HDR PhotoStudio, HDR Expose and 32 Float. It packs with loss or, if wanted, without. The programs keep the list of changes to the picture in its metadata.

## How to recognise it

Not found. The extension is `.bef`.

## Versions and variants

None recorded. The company's sheet names two kinds: 96 bits per pixel with decimal numbers (floating point), and 32 bits with whole numbers.

## What opens it

| Program | What it does |
|---|---|
| HDR PhotoStudio 2 and HDR Expose 1 to 3, Unified Color (closed) | read and write it |
| HDR Express 2, Unified Color (closed) | reads it |
| the maker's plug-in for Adobe Photoshop (closed) | reads and writes it in Photoshop; it comes with HDR Expose and 32 Float |

No open reader was found.

## Documentation

- [BEF Format](https://web.archive.org/web/2013/http://www.unifiedcolor.com/download/Unified_Color_BEF_format.pdf), the company's information sheet, archived copy; it does not describe the layout
- [HDR PhotoStudio 2 user manual](https://archive.org/details/manualzilla-id-5675534), Unified Color, 2010: BEF as the program's own format, and the settings for quality
- [HDR Expose user manual](https://archive.org/details/manualzilla-id-5851645), Unified Color, 2010: the same for the next program

### More links

- [About Unified Color](https://web.archive.org/web/20130817103526/http://www.unifiedcolor.com/about) → Information sheets → ... (from archive.org)
- [BEF (image format)](https://en.wikipedia.org/wiki/BEF_%28image_format%29)
- [The BEF file format](https://web.archive.org/web/20090311074636/http://www.unifiedcolor.com:80/hdr_bef_file_format), the maker's page of March 2009: what the format is for and how its quality is set
- [32 Float user manual](https://archive.org/details/manualzilla-id-5850802), Unified Color, 2010: names BEF as the program's own format

## Samples

None recorded yet.

## Original software

- HDR PhotoStudio (Windows and macOS) by Unified Color; it stopped in 2010, and the last version was 2.15.42. No copy was found
- HDR Expose, its successor. The maker's [download page for version 3](https://web.archive.org/web/20130810174623/http://www.unifiedcolor.com/download-hdr-expose-3), archived in August 2013, offered a trial of 30 days for Windows Vista to 8 and Mac OS 10.5 to 10.8. It asks for a name and an email address before the download, so no file was found in the archive
- HDR Express 2, the smaller program: [installer for Windows, 32 bits](https://web.archive.org/web/20150613105945/http://www.unifiedcolor.com/download/HDRExpress2Setup_x86.exe) (11.6 MB), archived in June 2015. It was not run
- [Comparison of the maker's programs](https://web.archive.org/web/20130817080746/http://www.unifiedcolor.com/compare-product-features), archived in August 2013: which of them open BEF and which bring the plug-in for Photoshop

## Related formats

- [Radiance HDR](../r/radiance-hdr.md) and [OpenEXR](../o/openexr.md): formats that the company compared it with

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 540](https://github.com/Hawkynt/PNGCrushCS/issues/540)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/BEF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BEF), CC0
- <https://en.wikipedia.org/wiki/HDR_PhotoStudio>
- [BEF Format](https://web.archive.org/web/2013/http://www.unifiedcolor.com/download/Unified_Color_BEF_format.pdf), information sheet, archived copy
- [HDR PhotoStudio 2 user manual](https://archive.org/details/manualzilla-id-5675534)
- [HDR Expose user manual](https://archive.org/details/manualzilla-id-5851645)
- [Comparison of the maker's programs](https://web.archive.org/web/20130817080746/http://www.unifiedcolor.com/compare-product-features)
