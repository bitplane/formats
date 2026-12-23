---
id: tim-playstation-graphics
name: "TIM (PlayStation graphics)"
also_known_as: []
kinds: ["texture"]
extensions: ["tim"]
mime_types: []
platforms: ["PlayStation"]
developers: []
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "TIM (PlayStation graphics)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["tim"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# TIM (PlayStation graphics)

TIM, or PSX TIM, is an uncompressed raster image file format associated with the Sony PlayStation family of video game consoles.

It supports 4- and 8-bit paletted images, and 15- and 24-bit full color images.

See also [TIM2](../t/tim2.md).

## How to recognise it

Files begin with (hex) bytes `10 00 00 00`.

Names other tools give it: `TIM image`, `PSX TIM`, `deark: tim`, `TIM PSX :tim:`, `image:Sony.TimFormat`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads |
| RECOIL | decodes the picture |
| wuimg | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| gameextractor | separate converter |
| GARbro | separate converter |
| GIMP | separate converter |
| XnView | named in its format list, depth unknown |
| deark | partial |
| paintDotNet (run by dexvert, win7) | another old program |
| noesis (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [tim2bmp](ftp://ibiblio.org/pub/linux/apps/graphics/convert/tim2bmp-1.0.tar.gz)

## Documentation

### More links

- [TIM Graphic Formats, By Klarth, Version 1.0](http://www.romhacking.net/documents/31/)
- [TIM Graphic Formats, By Klarth, Version 0.7](http://mrclick.zophar.net/TilEd/download/timgfx.txt)

## Samples

- <http://cd.textfiles.com/cdaction/cdaction20a/HORR/USA/> {DATA,EFFSPR,ITEM_M2}/*.TIM
- <http://cd.textfiles.com/pcgamesexe/pcge199902/RE2/COMMON/DATU/>
- <http://cd.textfiles.com/pcgamesexe/pcge199902/RE2/PL0/EMD0/>
- [dexvert samples: tim](https://sembiance.com/fileFormatSamples/image/tim/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Structure

A TIM file contains one uncompressed bitmap. It starts with this header:

```
typedef struct {
	unsigned long	magic;	/* Constant = 0x10 */
	unsigned long	type;
	unsigned long	offset; /* allways Size of Clut data + 12 */
	unsigned short	Palette Org X;
	unsigned short	Palette Org Y;
	unsigned short	palette_colors;
	unsigned short	nb_palettes;
} tim_header_t;
```

- `type` can be:
  - `0x08` for 4 bits paletted images
  - `0x09` for 8 bits paletted images
  - `0x02` for 16 bits true-colour images.
- `offset` is an offset to start of image data.
- `nb_palettes` is the number of palettes stored in the file, each palette having `palette_colors` colors.

#### Palettes

In the case of paletted images, palettes are following the header in the file. Each color is coded in a 16-bits RGB value, which format is A1B5G5R5. There are 'palette_colors'*'nb_palettes' values stored.

#### Image header

After the optionnal palettes, come the image header. The width is in 16bit words, it means the real width in pixel is `width*4` for 4-bits paletted images, `width*2`  for 8-bits paletted images and `width` for 16-bits paletted images.

```
typedef struct {
	unsigned short	width;	/* Width of image in 16-bits words */
	unsigned short	height; /* Height of image in pixels */
} tim_size_t;
```

#### Image data

- 4 bits images: Each pixel is stored in 4 bits (so 2 pixels per byte), bits 7-4 for first pixel, and bits 3-0 for second pixel. The value is an index in a palette stored in the beginning of the file.
- 8 bits images: Each pixel is stored in a byte, which is an index in a palette stored in the beginning of the file.
- 16 bits images: Each pixel is in [A1B5G5R5](https://fileformats.archiveteam.org/wiki/A1B5G5R5) format.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/PlayStation_(console)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TIM_(PlayStation_graphics)), CC0
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) (decoder source; formats.xml entry)
- [dexvert: `src/format/image/tim.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/tim.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 419
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 796
