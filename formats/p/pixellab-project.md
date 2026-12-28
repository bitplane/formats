---
id: pixellab-project
name: "PixelLab project"
also_known_as: ["PixelLab preset"]
kinds: ["raster", "vector", "document, catalogue or container"]
extensions: ["plp"]
mime_types: []
platforms: ["Android"]
developers: ["App Holdings"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["documentation", "samples", "date", "second reader"]
---

# PixelLab project

The project file of PixelLab, a program for Android that puts texts and shapes on pictures. All texts and shapes can still be changed. It has nothing to do with the web service of the same name for pixel art.

## How to recognise it

A ZIP archive with the file `data.plab`, a picture `thumb` without an ending, and a folder `res`. PixelLab itself writes the names with a slash in front, such as `/res/GmVI`; some ZIP programs need care with that.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PixelLab | the program itself |
| psd2plp (Python, probably mostly AI-written) | writes the format from Photoshop, SVG and its own files, and reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [psd2plp, notes on the format](https://github.com/Lemuelnk/psd2plp/blob/e18989c4a9d0779f37bf63596d8fe138b55cdc47/docs/PLP_FORMAT.md) (French), worked out from files

## Samples

None recorded yet.

## Original software

PixelLab for Android.

## Related formats

- [PNG](../p/png.md)
- [JPEG](../j/jpeg.md)

## Technical specification

### Files

| Name | Contents |
| --- | --- |
| `data.plab` | the whole project as JSON in UTF-8 |
| `thumb` | small picture for the list of projects, JPEG |
| `res/XXXX` | pictures and fonts. Names have four letters or digits and no ending. The first bytes tell PNG, JPEG, OpenType and TrueType apart |

The JSON names a resource by the path it had on the phone: `/storage/emulated/0/pixelLab/presets/NAME/res/XXXX`.

### Canvas

| Name | Meaning |
| --- | --- |
| `bgWidth`, `bgHeight` | size in pixels |
| `bgColor` | colour of the background |
| `bgPhotoSrc`, `bgPhotoCrop` | background picture and the part of it shown |
| `bgGradientV2` | gradient, as one text |
| `objectsBundle` | all objects, with names such as `shape0` and `text7` |
| `objectsIds` | the order of the objects, the lowest first |

A colour is a signed 32-bit number: transparency, red, green, blue from the highest byte down. −1 is white, −16777216 black, −65536 red.

### Places and sizes
They are not in pixels of the canvas. PixelLab works in a frame 708 wide; its height is `708 × bgHeight ÷ bgWidth`, rounded. To get pixels, multiply by `bgWidth ÷ 708`. Each object keeps the size of this frame in `shapeOldContainerWidth` and `shapeOldContainerHeight`.

### Objects

| Name | Meaning |
| --- | --- |
| `shapeX`, `shapeY` | top left corner, whole numbers |
| `shapeWidth`, `shapeHeight` | size, written as text |
| `shapeRotation` | degrees, written as text |
| `shapeOpacity` | 0 to 100 |
| `shapeImageShapeType` | 2: a picture, 5: a drawn shape |
| `shapeImageSrc` | holds `imgSrcPath`, the path of the picture |
| `shapeColorOverlayEnabled`, `shapeColorOverlayColor` | colour laid over the shape |
| `textTextString` | the text, with `\n` for a new line |
| `textTextSize`, `textRotation` | written as text |
| `textTextColor`, `textTextFont` | colour and font for parts of the text. Each part has a start and an end; the first covers the whole text, later ones override it |
| `textMaxWidth` | width at which lines break, −1 for none |
| `textAlignment` | a set of bits; 8388659 is left |

There are many more names, for shadow, outline, relief and depth. An object has about 70.

## Open questions and notes

- When PixelLab saves a file, it gives the resources new names, sometimes keeps the old ones as well, and numbers the objects anew.
- One key of the drawn shapes, `qUDmYrz`, has a name without meaning. It holds the kind of shape.
- One website calls the format plain text. That fits only the `data.plab` inside.
- Still to find: a source by the maker
- App Holdings is the name at Google Play today. The internal name of the program has `imaginstudio` in it, so it may have begun with another maker.

## Sources

- Date: no source
- [psd2plp, notes on the parts of PixelLab](https://github.com/Lemuelnk/psd2plp/blob/e18989c4a9d0779f37bf63596d8fe138b55cdc47/docs/PLP_ENGINE.md)
- [psd2plp, what is not known](https://github.com/Lemuelnk/psd2plp/blob/e18989c4a9d0779f37bf63596d8fe138b55cdc47/docs/LIMITS.md) (French)
- [psd2plp, the reader](https://github.com/Lemuelnk/psd2plp/blob/e18989c4a9d0779f37bf63596d8fe138b55cdc47/src/psd2plp/pixellab/reader.py)
- [psd2plp, the writer](https://github.com/Lemuelnk/psd2plp/blob/e18989c4a9d0779f37bf63596d8fe138b55cdc47/src/psd2plp/pixellab/writer.py)
- [psd2plp, README](https://github.com/Lemuelnk/psd2plp/blob/e18989c4a9d0779f37bf63596d8fe138b55cdc47/README.md)
- [What is a PixelLab PLP file](https://www.bannerplp.com/2023/01/what-is-pixellab-plp-file-how-to-open.html)
- [psd2plp, notes on the format](https://github.com/Lemuelnk/psd2plp/blob/e18989c4a9d0779f37bf63596d8fe138b55cdc47/docs/PLP_FORMAT.md)
- Developer: [PixelLab at Google Play](https://play.google.com/store/apps/details?id=com.imaginstudio.imagetools.pixellab)
