---
id: microsoft-image-composer
name: "Microsoft Image Composer"
also_known_as: ["Microsoft Digital Image MIC (OLE FPX)"]
kinds: ["raster"]
extensions: ["mic"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "<=2010"
date_basis: "sourced limit: XnView's format list of February 2010 names it; our estimate without a source: about 1996"
registry_ids:
  just_solve: "Microsoft Image Composer"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["microsoftImageComposer"]
opened_by: "library"
status: researched
needs: ["date", "versions", "specification"]
---

# Microsoft Image Composer

Pictures from Microsoft Image Composer, a graphics editor that came with some versions of FrontPage. A picture is put together from separate cut-out images, called sprites.

## How to recognise it

It is an [OLE2](https://en.wikipedia.org/wiki/Compound_File_Binary_Format) file and begins with `D0 CF 11 E0 A1 B1 1A E1`, like old Word files. Inside are parts whose names end in `.ACI`, each with an `Image`. The extension is `.mic`.

Names other tools give it: `Microsoft Image Composer graphics`.

## Versions and variants

None recorded yet.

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

None recorded yet.

## Related formats

- [MIX (PhotoDraw)](../m/mix-photodraw.md): the format of the program that replaced it
- [TIFF](../t/tiff.md): how each sprite is stored

## Technical specification

From Pillow's source. Every part named `<something>.ACI/Image` is a complete [TIFF](../t/tiff.md) file. How the sprites are placed was not found.

## Open questions and notes

- Pillow opens each sprite as a separate TIFF image
- it does not build the composition

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20100203105104/http://www.xnview.com/en/formats.html), archived 3 February 2010
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Microsoft_Image_Composer), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 277
- [dexvert: `src/format/image/microsoftImageComposer.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/microsoftImageComposer.js)
- [pillow: `src/PIL/MicImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/MicImagePlugin.py)
