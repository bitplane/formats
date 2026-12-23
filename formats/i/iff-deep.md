---
id: iff-deep
name: "IFF-DEEP"
also_known_as: []
kinds: ["raster"]
extensions: ["deep", "mpic"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "~1991"
date_basis: "sourced"
registry_ids:
  just_solve: "IFF-DEEP"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["deep"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# IFF-DEEP

IFF-DEEP (or DEEP) is a raster image and animation format, originally associated with the TVPaint and XiPaint applications. It supports various "truecolor" formats. It uses the [IFF](https://fileformats.archiveteam.org/wiki/IFF) metaformat.

It should not be confused with truecolor [ILBM](../i/ilbm.md) images, which are also sometimes called "deep", and also use IFF.

## How to recognise it

A DEEP file begins with ASCII "`FORM`". At offset 8 is either "`DEEP`" or "`TVPP`".

Names other tools give it: `IFF DEEP animation/bitmap`, `IFF data, DEEP`, `deark: deep (IFF-DEEP)`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| RECOIL | decodes the picture: own decoder for DEEP and TVPP |
| FFmpeg | separate converter |
| iff_convert | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [FFmpeg](https://fileformats.archiveteam.org/wiki/FFmpeg)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [iff-convert](http://www.boomerangsworld.de/cms/tools/iff-convert.html)
- [deark](https://entropymine.com/deark/)

## Documentation

- [DEEP IFF Chunky Pixel Image](http://wiki.amigaos.net/wiki/DEEP_IFF_Chunky_Pixel_Image), from the AmigaOS Documentation Wiki

## Samples

- <http://cd.textfiles.com/globalamiga/Graphic/Painting/XiPaint3.1/Pictures/>
- [dexvert samples: deep](https://sembiance.com/fileFormatSamples/image/deep/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/TVPaint_Animation>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/IFF-DEEP), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 208
- [recoil: `recoil.fu` line 15539](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15539)
- [dexvert: `src/format/image/deep.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/deep.js)
