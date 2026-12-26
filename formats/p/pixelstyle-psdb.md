---
id: pixelstyle-psdb
name: "PixelStyle project"
also_known_as: ["PSDB"]
kinds: ["raster", "vector"]
extensions: ["psdb"]
mime_types: []
platforms: ["macOS"]
developers: ["EffectMatrix"]
first_released: "<=2015"
date_basis: "sourced limit: the project file code is dated 18 September 2015"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# PixelStyle project

The project file of PixelStyle, a photo editor for the Mac that grew out of the free editor Seashore. It keeps all layers: pictures, texts and vector shapes, with their effects.

## How to recognise it

A keyed archive, the form in which Mac programs store whole objects. As a rule that is a binary property list, which begins with the text `bplist00`. Its top object has the key `content`. The mark of a PixelStyle file is an object with the keys `versionMajor`, `Xres`, `Yres` and `layers`.

Despite the name it isn't a Photoshop file. PixelStyle can also write GIMP's [XCF](../x/xcf.md) format, which is a different thing.

## Versions and variants

- Version 1.0 is the only one in the source. A newer number is refused with the advice to update the program.
- After a crash, copies named `NAME_ID_0_CRASHTAG.psdb` and `NAME_ID_1_CRASHTAG.psdb` can be left. They are normal project files.

## What opens it

| Program | What it does |
|---|---|
| PixelStyle (Mac, free source) | reads and writes the format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PixelStyle help](http://www.effectmatrix.com/mac-appstore/PixelStyle-help.htm)
- [PixelStyle, the code that writes a project](https://github.com/hansewu/PixelStyle/blob/f924550adb51fbbd8302f77746dbd2f429e7f8ab/PixelStyle/source/exporter/PSExporter.m)

## Samples

None recorded yet.

## Original software

PixelStyle by EffectMatrix.

## Related formats

- [XCF](../x/xcf.md)

## Technical specification

Numbers and switches are stored as number objects under a key, texts as text objects.

### The picture

| Key | Meaning |
| --- | --- |
| `system` | the text `mac` |
| `descrip` | empty text |
| `versionMajor`, `versionMinor` | 1 and 0 |
| `width`, `height` | size in pixels |
| `Xres`, `Yres` | resolution |
| `type` | kind of picture |
| `selectedChannel` | which channels are being edited |
| `layers` | list of the layers |
| `activeLayerIndex` | number of the chosen layer |

### Every layer

| Key | Meaning |
| --- | --- |
| `layerFormat` | 0 picture, 1 text, 2 vector, 3 filter |
| `layerName` | name |
| `width`, `height` | size in pixels |
| `offsetX`, `offsetY` | place in the picture |
| `opacity` | how opaque it is |
| `visible`, `lock`, `link`, `floating` | switches |
| `spp` | bytes for each pixel |
| `blendMode` | how it is mixed with the layers below |
| `hasAlpha` | whether it has transparency |
| `alphaPremultiplied` | whether the colours are already multiplied by it |
| `PSSmartFilterManager` | the effects: number, names and settings of each filter |

### Pixels
Only picture layers have the key `data`. It holds the pixels packed with gzip. Unpacked they are `width × height × spp` bytes, line after line without padding, one byte for each channel.

### Text and vector layers
They have no pixels; the program draws them anew.

- A text layer has `PSTextObject`, the text with its look, and `PSpointTextStart`, the point where it starts.
- A vector layer has `WDLayer`, an object of the free drawing program Inkpad with its list of shapes, and `PSLayerTransform`, six numbers that move, turn and scale it.

## Open questions and notes

- The PNG writer of the program takes the last channel as transparency. So the order red, green, blue, transparency is likely, but no file was looked at.
- Still to find: order of the colours in the picture data
- Still to find: how text objects are stored

## Sources

- [PixelStyle, reading a project](https://github.com/hansewu/PixelStyle/blob/f924550adb51fbbd8302f77746dbd2f429e7f8ab/PixelStyle/source/document/PixelStyleProjectContent.m)
- [PixelStyle, the picture](https://github.com/hansewu/PixelStyle/blob/f924550adb51fbbd8302f77746dbd2f429e7f8ab/PixelStyle/source/document/PSContent.m)
- [PixelStyle, all layers](https://github.com/hansewu/PixelStyle/blob/f924550adb51fbbd8302f77746dbd2f429e7f8ab/PixelStyle/source/document/PSAbstractLayer.m)
- [PixelStyle, kinds of layers](https://github.com/hansewu/PixelStyle/blob/f924550adb51fbbd8302f77746dbd2f429e7f8ab/PixelStyle/source/document/PSAbstractLayer.h)
- [PixelStyle, picture layers](https://github.com/hansewu/PixelStyle/blob/f924550adb51fbbd8302f77746dbd2f429e7f8ab/PixelStyle/source/document/PSLayer.m)
- [PixelStyle, text layers](https://github.com/hansewu/PixelStyle/blob/f924550adb51fbbd8302f77746dbd2f429e7f8ab/PixelStyle/source/document/PSTextLayer.m)
- [PixelStyle, vector layers](https://github.com/hansewu/PixelStyle/blob/f924550adb51fbbd8302f77746dbd2f429e7f8ab/PixelStyle/source/document/PSVecLayer.m)
- [PixelStyle, filters](https://github.com/hansewu/PixelStyle/blob/f924550adb51fbbd8302f77746dbd2f429e7f8ab/PixelStyle/source/document/PSSmartFilterManager.m)
- [Inkpad part, layers](https://github.com/hansewu/PixelStyle/blob/f924550adb51fbbd8302f77746dbd2f429e7f8ab/PixelStyle/source/Inkpad/Inkpad-Core/Model/WDLayer.m)
- [Inkpad part, packing](https://github.com/hansewu/PixelStyle/blob/f924550adb51fbbd8302f77746dbd2f429e7f8ab/PixelStyle/source/Inkpad/Inkpad-Core/Additions/NSData+Additions.m)
- [PixelStyle, PNG writer](https://github.com/hansewu/PixelStyle/blob/f924550adb51fbbd8302f77746dbd2f429e7f8ab/PixelStyle/source/exporter/PNGExporter.m)
- [PixelStyle, documents](https://github.com/hansewu/PixelStyle/blob/f924550adb51fbbd8302f77746dbd2f429e7f8ab/PixelStyle/source/document/PSDocument.m)
- [PixelStyle, README](https://github.com/hansewu/PixelStyle/blob/f924550adb51fbbd8302f77746dbd2f429e7f8ab/README.md)
- [PixelStyle help](http://www.effectmatrix.com/mac-appstore/PixelStyle-help.htm)
- [PixelStyle, the code that writes a project](https://github.com/hansewu/PixelStyle/blob/f924550adb51fbbd8302f77746dbd2f429e7f8ab/PixelStyle/source/exporter/PSExporter.m)
