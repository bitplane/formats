---
id: hp-photo-album
name: "HP Photo Album"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["albm"]
mime_types: []
platforms: ["Windows"]
developers: ["Hewlett-Packard"]
first_released: "<=2001"
date_basis: "sourced limit: the year in the title of the disc with the program at the Internet Archive"
registry_ids:
  just_solve: "HP Photo Album"
  pronom: ["fmt/1332"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples"]
---

# HP Photo Album

HP PhotoSmart Photo Printing Software creates a file with the extension .ALBM which contains the images for a printing project.

## How to recognise it

A Microsoft compound file, which begins with `D0 CF 11 E0`. It has parts named `ImagesStore` and `PagesStore`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| HP Photo Album | not given | [fmt/1332](https://pronom.nationalarchives.gov.uk/fmt/1332) |

## What opens it

| Program | What it does |
|---|---|
| Albm++ (free, Windows) | unpacks the pictures inside: unpacks the stored photos |

This comes from an independent secondary source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [HP Photo Printing Software](https://archive.org/details/HP_Photosmart_1315-1218-1215-1115-1100-1000-100_Printers_C8441-10005_HP_2001)
- [Albm++](https://www.logipole.com/download-en.htm)

## Documentation

### More links

- [HP Photo and Imaging Software Versions 1.1 and 2.0 Versions](https://support.hp.com/sg-en/product/hp-photosmart-1200-photo-scanner/215156/document/c01285033/)
- [Open .albm files from Photosmart](https://h30434.www3.hp.com/t5/Printers-Archive-Read-Only/Open-albm-files-from-Photosmart/td-p/3530205)
- [HP Photo and Imaging Softwares](http://hpanswers.blogspot.com/2008/05/hp-photo-and-imaging-softwaresold.html)

## Samples

None recorded yet.

## Original software

- [HP Photo Printing Software](https://archive.org/details/HP_Photosmart_1315-1218-1215-1115-1100-1000-100_Printers_C8441-10005_HP_2001) (2001), Windows, archive.org; writes the format

## Related formats

None recorded yet.

## Technical specification

What the ArchiveTeam wiki says:

### File Format

.ALBM files are are based on [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File) format. OLE container contains two folders "ImagesStore" and "PagesStore" as well as a file "AlbumAttributesStream".

## Open questions and notes

None recorded yet.

## Sources

- Date: [HP Photosmart disc C8441-10005](https://archive.org/details/HP_Photosmart_1315-1218-1215-1115-1100-1000-100_Printers_C8441-10005_HP_2001)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HP_Photo_Album), CC0
- <https://www.softpedia.com/get/Multimedia/Graphic/Graphic-Viewers/Albm.shtml>
