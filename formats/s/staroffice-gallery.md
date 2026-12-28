---
id: staroffice-gallery
name: "StarOffice Gallery"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["sdg", "sdv", "thm"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["Star Division"]
first_released: "<=1996"
date_basis: "sourced limit: the dates of the galleries on the CD of StarOffice 4.0"
registry_ids:
  just_solve: "StarOffice Gallery"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["starOfficeGallery"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# StarOffice Gallery

StarOffice Gallery is a format associated with the StarOffice office suite, and early versions of OpenOffice.org. It is apparently for clip art, and document themes/templates. For related formats, see [StarOffice binary formats](https://fileformats.archiveteam.org/wiki/StarOffice_binary_formats).

It is usually in the form of three files, with extensions .sdg, .sdv, and .thm. The SDG file apparently contains images. The SDV file uses [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File) format.

## How to recognise it

The `.sdv` file is an OLE2 file and starts with `D0 CF 11 E0 A1 B1 1A E1`.

## Versions and variants

A gallery has three files that belong together: `.thm`, `.sdg` and `.sdv`.

## What opens it

| Program | What it does |
|---|---|
| LibreOffice | reads and writes whole galleries |
| XnView | named in its format list, depth unknown |
| PNGCrushCS | shows only the small previews; it does not say where its layout comes from |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- <https://archive.apache.org/dist/incubator/ooo/stable/> - Old versions of OpenOffice.org

## Documentation

- [LibreOffice: `galtheme.cxx`](https://github.com/LibreOffice/core/blob/b29a086d9d9098af6ded1ddac93f289e811d0364/svx/source/gallery2/galtheme.cxx)

## Samples

- [A forum thread with some samples](https://newsgroup.xnview.com/viewtopic.php?f=36&t=39611)
- [dexvert samples: starOfficeGallery](https://sembiance.com/fileFormatSamples/image/starOfficeGallery/)
- [StarOffice 4.0](https://archive.org/details/staroffice-4-0-oem-sp2-star-division-1998), folder `CLIPART`: `CLIPART/ALPHABET/SG31.SDG` with `SG31.THM`, `CLIPART/ANATOMY/SG33.SDG` and many more
- [StarOffice 5.1](https://archive.org/details/Office51), folder `addon/clipart`, such as `alphabet/sg79.sdg`

## Original software

- [StarOffice 3.1](https://archive.org/details/starofficev31_openlinux_700star001), Linux, 1997
- [StarOffice 4.0 SP2](https://archive.org/details/staroffice-4-0-oem-sp2-star-division-1998), 1998
- [StarOffice 5.1](https://archive.org/details/Office51), 1999

## Related formats

- [StarOffice drawing](../s/sda-staroffice.md)

## Technical specification

Low byte first. The `.thm` file has a version, the name of the theme and the number of items. For each item it gives the kind and where the item starts in the `.sdg` file.

## Open questions and notes

None recorded yet.

## Sources

- Date: `CLIPART/ALPHABET/SG31.SDG` of 26 January 1996 on the [CD of StarOffice 4.0](https://archive.org/details/staroffice-4-0-oem-sp2-star-division-1998)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/StarOffice_Gallery), CC0
- [LibreOffice: `galtheme.cxx`](https://github.com/LibreOffice/core/blob/b29a086d9d9098af6ded1ddac93f289e811d0364/svx/source/gallery2/galtheme.cxx)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 425
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Sdg`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Sdg)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
