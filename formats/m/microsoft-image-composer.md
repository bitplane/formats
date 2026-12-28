---
id: microsoft-image-composer
name: "Microsoft Image Composer"
also_known_as: ["Microsoft Digital Image MIC (OLE FPX)"]
kinds: ["raster"]
extensions: ["mic"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "1996"
date_basis: "sourced: version 1.0 came with FrontPage 97, by Microsoft's announcement of October 1996"
registry_ids:
  just_solve: "Microsoft Image Composer"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["microsoftImageComposer"]
opened_by: "library"
status: researched
needs: ["versions", "specification"]
---

# Microsoft Image Composer

Pictures from Microsoft Image Composer, a graphics editor that came with some versions of FrontPage. A picture is put together from separate cut-out images, called sprites.

## How to recognise it

It is an [OLE2](https://en.wikipedia.org/wiki/Compound_File_Binary_Format) file and begins with `D0 CF 11 E0 A1 B1 1A E1`, like old Word files. Inside are parts whose names end in `.ACI`, each with an `Image`. The extension is `.mic`.

Names other tools give it: `Microsoft Image Composer graphics`.

## Versions and variants

| Version of the program | Date | Source |
|---|---|---|
| 1.0 | 1996 | [Microsoft](https://news.microsoft.com/source/1996/10/29/microsoft-frontpage-97-beta-exceeds-230000-downloads-in-first-three-weeks-of-availability-extends-lead-as-top-internet-and-intranet-web-authoring-and-management-tool/), in the Bonus Pack of FrontPage 97 |
| 1.5 | 1997 | [Internet Archive](https://archive.org/details/MSIC15), with FrontPage 98 |

Whether the files differ was not found.

## What opens it

| Program | What it does |
|---|---|
| Pillow | opens each sprite as a picture of its own, but does not put the whole picture together; needs the olefile package |
| Microsoft PhotoDraw | old program that dexvert uses to convert the files |
| Konvertor, ThumbsPlus, XnView | named in format lists |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. Pillow's source shows where the sprites are.

## Samples

- [dexvert samples: microsoftImageComposer](https://sembiance.com/fileFormatSamples/image/microsoftImageComposer/)

## Original software

- [Microsoft Image Composer 1.5](https://archive.org/details/MSIC15), Windows, 1997. It was not opened for this page.

## Related formats

- [MIX (PhotoDraw)](../m/mix-photodraw.md): the format of the program that replaced it
- [TIFF](../t/tiff.md): how each sprite is stored

## Technical specification

From Pillow's source. Every part named `<something>.ACI/Image` is a complete [TIFF](../t/tiff.md) file. How the sprites are placed was not found.

## Open questions and notes

- Pillow opens each sprite as a separate TIFF image
- it does not build the composition

## Sources

- Date: [Microsoft on FrontPage 97](https://news.microsoft.com/source/1996/10/29/microsoft-frontpage-97-beta-exceeds-230000-downloads-in-first-three-weeks-of-availability-extends-lead-as-top-internet-and-intranet-web-authoring-and-management-tool/), 29 October 1996
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Microsoft_Image_Composer), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 277
- [dexvert: `src/format/image/microsoftImageComposer.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/microsoftImageComposer.js)
- [pillow: `src/PIL/MicImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/MicImagePlugin.py)
