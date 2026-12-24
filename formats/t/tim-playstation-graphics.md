---
id: tim-playstation-graphics
name: "TIM (PlayStation graphics)"
also_known_as: []
kinds: ["texture"]
extensions: ["tim"]
mime_types: []
platforms: ["PlayStation"]
developers: ["Sony"]
first_released: "1994"
date_basis: "sourced limit: the year the console came out"
registry_ids:
  just_solve: "TIM (PlayStation graphics)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["tim"]
opened_by: "library"
status: researched
needs: []
---

# TIM (PlayStation graphics)

TIM, or PSX TIM, is an uncompressed raster image file format associated with the Sony PlayStation family of video game consoles.

It supports 4- and 8-bit paletted images, and 15- and 24-bit full color images.

See also [TIM2](../t/tim2.md).

## How to recognise it

Files begin with (hex) bytes `10 00 00 00`.

Names other tools give it: `TIM image`, `PSX TIM`, `deark: tim`, `TIM PSX :tim:`, `image:Sony.TimFormat`.

## Versions and variants

| Extension | What it holds |
|---|---|
| `.tim` | pixels, with or without a palette |
| `.pxl` | only the pixels |
| `.clt` | only the palette, always kind 2 (16 bits) |

By Sony's own document a `.pxl` file starts with the byte `11` and a `.clt` file with `12`. Existing games do it the other way round, says Martin Korth, so a reader should look at the rest of the file.

There are pictures with 4, 8, 16 and 24 bits for each pixel. The newer [TIM2](../t/tim2.md) is a different format.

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

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [tim2bmp](ftp://ibiblio.org/pub/linux/apps/graphics/convert/tim2bmp-1.0.tar.gz)

## Documentation

- [TIM/PXL/CLT](https://problemkaputt.de/psxspx-cdrom-file-video-texture-image-tim-pxl-clt-sony.htm) in Martin Korth's PlayStation notes: the header bit by bit, the two sister formats and faults in known files
- [TIM (PlayStation graphics)](http://justsolve.archiveteam.org/wiki/TIM_(PlayStation_graphics)) on the ArchiveTeam wiki: the header and the pixels
- The [source of wuimg](https://codeberg.org/kaleido/wuimg) also describes the header

## Samples

- <http://cd.textfiles.com/cdaction/cdaction20a/HORR/USA/> {DATA,EFFSPR,ITEM_M2}/*.TIM
- <http://cd.textfiles.com/pcgamesexe/pcge199902/RE2/COMMON/DATU/>
- <http://cd.textfiles.com/pcgamesexe/pcge199902/RE2/PL0/EMD0/>
- [dexvert samples: tim](https://sembiance.com/fileFormatSamples/image/tim/)

## Original software

None recorded yet.

## Related formats

- [TIM2](../t/tim2.md): the PlayStation 2 format with a similar name

## Technical specification

Low byte first. A picture without a palette has type 2 (16 bits) or 3 (24 bits). In 16-bit colours the top bit controls whether the pixel is see-through. The full layout is below.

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
- `offset` counts from byte 8, where it stands itself. The image header starts at 8 + `offset`. Without a palette, everything from `offset` on is left out, and the image header starts at 8.
- The lowest three bits of `type` are the kind of picture: 0 for 4 bits, 1 for 8, 2 for 16, 3 for 24. Bit 3 (value 8) says that there is a palette.
- `nb_palettes` is the number of palettes stored in the file, each palette having `palette_colors` colors.

#### Palettes

In the case of paletted images, palettes are following the header in the file. Each color is coded in a 16-bits RGB value, which format is A1B5G5R5. There are 'palette_colors'*'nb_palettes' values stored.

#### Image header

After the optional palettes comes the image header. The width is in 16-bit words, it means the real width in pixel is `width*4` for 4-bits paletted images, `width*2`  for 8-bits paletted images and `width` for 16-bits paletted images.

```
typedef struct {
	unsigned long	size;	/* Size of this header and the pixels */
	unsigned short	Image Org X;
	unsigned short	Image Org Y;
	unsigned short	width;	/* Width of image in 16-bits words */
	unsigned short	height; /* Height of image in pixels */
} tim_size_t;
```

#### Image data

- 4 bits images: Each pixel is stored in 4 bits (so 2 pixels per byte), bits 3-0 for the first pixel, and bits 7-4 for the second. The value is an index in a palette stored in the beginning of the file.
- 8 bits images: Each pixel is stored in a byte, which is an index in a palette stored in the beginning of the file.
- 24 bits images: Each pixel has three bytes: red, green, blue. The width is again in 16-bit words, so it is 3/2 of the width in pixels.
- 16 bits images: Each pixel is in [A1B5G5R5](https://fileformats.archiveteam.org/wiki/A1B5G5R5) format.

### More from Martin Korth's notes

- The first four bytes are the mark `10`, the version 0, and two bytes that are normally 0. A 1 or 2 in them means a packed TIM, a change made by some games.
- Kind 4 in the lowest three bits is "mixed". The kind is only a hint for a viewer. The console just copies the data to its video memory, and the game says how to read them.
- Positions and widths count units of 16 bits in the video memory.
- Sections are normally a multiple of 4 bytes long, but some games have other sizes.
- Known faults: a section size that is wrong by 2 bytes, pictures of 0×0, and headers with the wrong kind.

## Open questions and notes

- For 4-bit pictures the wiki says that the high half of a byte is the first pixel. RECOIL and wuimg both take the low half first.

## Sources

- Date: [Wikipedia: PlayStation](https://en.wikipedia.org/wiki/PlayStation_%28console%29)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TIM_(PlayStation_graphics)), CC0
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) (decoder source; formats.xml entry)
- [dexvert: `src/format/image/tim.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/tim.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 419
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 796
- [RECOIL's `recoil.fu`, line 5505](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L5505)
- [wuimg: `src/lib/tim.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/tim.c)
- [TIM/PXL/CLT](https://problemkaputt.de/psxspx-cdrom-file-video-texture-image-tim-pxl-clt-sony.htm)
- [TIM (PlayStation graphics)](http://justsolve.archiveteam.org/wiki/TIM_(PlayStation_graphics))
