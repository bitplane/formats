---
id: staroffice-gallery
name: "StarOffice Gallery"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["sdg", "sdv", "thm"]
mime_types: []
platforms: []
developers: ["Star Division"]
first_released: "~1996"
date_basis: "estimate, with a sourced limit of >=1985"
registry_ids:
  just_solve: "StarOffice Gallery"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["starOfficeGallery"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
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

- [LibreOffice: `galtheme.cxx`](https://github.com/LibreOffice/core/blob/master/svx/source/gallery2/galtheme.cxx)

## Samples

- [A forum thread with some samples](https://newsgroup.xnview.com/viewtopic.php?f=36&t=39611)
- [dexvert samples: starOfficeGallery](https://sembiance.com/fileFormatSamples/image/starOfficeGallery/)

## Original software

None recorded yet.

## Related formats

- [StarOffice drawing](../s/sda-staroffice.md)

## Technical specification

Low byte first. The `.thm` file has a version, the name of the theme and the number of items. For each item it gives the kind and where the item starts in the `.sdg` file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/StarOffice>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/StarOffice_Gallery), CC0
- [LibreOffice: `galtheme.cxx`](https://github.com/LibreOffice/core/blob/master/svx/source/gallery2/galtheme.cxx)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 425
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Sdg`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Sdg)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
