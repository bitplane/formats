---
id: microsoft-image-composer
name: "Microsoft Image Composer"
also_known_as: ["Microsoft Digital Image MIC (OLE FPX)"]
kinds: ["raster"]
extensions: ["mic"]
mime_types: []
platforms: []
developers: []
first_released: "~1996"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Microsoft Image Composer"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["microsoftImageComposer"]
opened_by: "library"
status: draft
needs: ["date", "versions", "specification"]
---

# Microsoft Image Composer

Microsoft Image Composer was a graphics editor bundled with some versions of Microsoft FrontPage. It has a proprietary native .mic image format.

Its successor was [PhotoDraw](../m/mix-photodraw.md).

## How to recognise it

Names other tools give it: `Microsoft Image Composer graphics`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads, with conditions |
| XnView | named in its format list, depth unknown |
| photoDraw (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [ThumbsPlus](http://www.cerious.com/)

## Documentation

### More links

- [Microsoft_IC.pdf](http://www.emcp.com/product_catalog/marquee_resource_center/FrontPage/student_resources/Microsoft_IC.pdf)

## Samples

- [dexvert samples: microsoftImageComposer](https://sembiance.com/fileFormatSamples/image/microsoftImageComposer/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- Pillow opens each sprite as a separate TIFF image
- it does not build the composition

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Microsoft_Image_Composer), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 277
- [dexvert: `src/format/image/microsoftImageComposer.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/microsoftImageComposer.js)
- [pillow: `src/PIL/MicImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/MicImagePlugin.py)
