---
id: directdraw-surface
name: "DirectDraw Surface"
also_known_as: ["3Dc", "ATI1", "ATI2", "DXN", "BC4", "BC5", "DDS"]
kinds: ["texture"]
extensions: ["dds", "texture"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft", "ATI"]
first_released: "~1999"
date_basis: "sourced"
registry_ids:
  just_solve: "DirectDraw Surface"
  pronom: ["fmt/1040"]
  wikidata: []
  loc: []
  dexvert: ["dds", "ddsMIPChain", "dxtMipmap"]
opened_by: "library"
status: researched
needs: []
---

# DirectDraw Surface

DirectDraw Surface (DDS) is an image file format developed by Microsoft. It is associated with DirectX and related APIs. Some video game graphics use this format. Images may be uncompressed, or use one of several compression algorithms.

## How to recognise it

DDS files begin with ASCII characters "`DDS `" (hex `44 44 53 20`).

Names other tools give it: `DirectX DirectDraw Surface`, `Microsoft DirectDraw Surface`, `DirectDraw Surface`, `image/x-dds`, `piped dds sequence (dds_pipe)`, `image:DirectDraw.DdsFormat`, `image/vnd.ms-dds`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| DirectX 7 | 1999 | first version | [Wikipedia: DirectDraw Surface](https://en.wikipedia.org/wiki/DirectDraw_Surface) |
| DirectX 8 | not found | volume textures | [Wikipedia: DirectDraw Surface](https://en.wikipedia.org/wiki/DirectDraw_Surface) |
| Direct3D 10 | not found | arrays of textures | [Wikipedia: DirectDraw Surface](https://en.wikipedia.org/wiki/DirectDraw_Surface) |

PRONOM: [fmt/1040](https://pronom.nationalarchives.gov.uk/fmt/1040).

### ATI1 and ATI2 (3Dc)

Two ways of packing textures, made by ATI. Such files have `ATI1` or `ATI2` at offset 84 in place of `DXT1` and the like.

| Code | What it holds | Source |
|---|---|---|
| `ATI1` | one value per pixel; the same as BC4 | [Pillow](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/DdsImagePlugin.py) |
| `ATI2` | 3Dc: two values per pixel; the same as BC5. Meant for normal maps, which store the direction of a surface instead of a colour | [Pillow](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/DdsImagePlugin.py), [Wikipedia](https://en.wikipedia.org/wiki/3Dc) |

Pillow and ImageMagick read them.

### Under another ending

The game PAYDAY 2 keeps its DDS files with the ending `.texture` ([payday2-bundle-webdav](https://github.com/kythyria/payday2-bundle-webdav/blob/3d686d4c81ac97035d20d9de82697f79c7c39404/README.md), [Steam forum](https://steamcommunity.com/app/218620/discussions/15/624076851303585945)). The `.texture` files of [Medieval II: Total War](../m/medieval-ii-texture.md) are different: they have 48 extra bytes in front.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads and writes |
| image-rs | reads, with conditions |
| image-extras | reads |
| GDAL | decodes the picture |
| ffmpeg | decodes the picture |
| OIIO | decodes the picture |
| vibe2png (AI-written decoder in dexvert) | decodes the picture |
| gameextractor | separate converter |
| GIMP | separate converter |
| GARbro | separate converter |
| ImageMagick (via dexvert) | separate converter |
| iconvert | separate converter |
| XnView | named in its format list, depth unknown |
| paintDotNet (run by dexvert, win7) | another old program |
| noesis (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) (read support starting with v6.3.9-2; write support starting with v6.8.6-10)
- [DDS Plugin for GIMP](http://code.google.com/p/gimp-dds/)
- [NVIDIA DDS Utilities](https://developer.nvidia.com/content/dds-utilities-83111271645)
- [Paint.NET](http://www.getpaint.net/)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

- [Programming Guide for DDS](https://learn.microsoft.com/en-us/windows/win32/direct3ddds/dx-graphics-dds-pguide), Microsoft: file layout and header
- Older addresses of the same reference: [1](http://msdn.microsoft.com/en-us/library/windows/desktop/bb943992%28v=vs.85%29.aspx), [2](http://msdn.microsoft.com/en-us/library/windows/desktop/bb943990%28v=vs.85%29.aspx)
- [Wikipedia article](https://en.wikipedia.org/wiki/DirectDraw_Surface)
- [Wikipedia: 3Dc](https://en.wikipedia.org/wiki/3Dc)

## Samples

- [tombexcavator samples](http://code.google.com/p/tombexcavator/source/browse/#svn%2Ftrunk%2Fdata%2FDDS)
- [dexvert samples: dds](https://sembiance.com/fileFormatSamples/image/dds/)
- [dexvert samples: ddsMIPChain](https://sembiance.com/fileFormatSamples/image/ddsMIPChain/)
- [dexvert samples: dxtMipmap](https://sembiance.com/fileFormatSamples/image/dxtMipmap/)

## Original software

None recorded yet.

## Related formats

- `.dxtmipmap`: a similar texture found in games, read by Game Extractor through dexvert

## Technical specification

Little-endian. From Microsoft's guide: the file starts with `DDS `, then a header that describes the picture and its pixel format, then the pixels, uncompressed or in DXTn blocks. One file can hold a single picture, a picture with smaller copies (mipmaps), a cube map, a volume or, since Direct3D 10, an array of pictures.

| Byte | Size | Meaning |
|---|---|---|
| 4 | 4 | 124, the size of the header without `DDS ` |
| 8 | 4 | flags |
| 12 | 4 | height |
| 16 | 4 | width |
| 20 | 4 | bytes in a row, or in the whole picture if packed; not reliable |
| 24 | 4 | depth of a volume |
| 28 | 4 | number of sizes (mipmaps), with the full one |
| 32 | 44 | empty |
| 76 | 4 | 32, the size of the pixel format |
| 80 | 4 | flags: 1 alpha, 4 a code at byte 84, 40 (hex) RGB, 20000 (hex) grey |
| 84 | 4 | code such as `DXT1` or `DX10` |
| 88 | 4 | bits per pixel |
| 92 | 16 | bits that hold red, green, blue and alpha |
| 108 | 20 | more flags: cube map, volume |

The pixels start at byte 128. With the code `DX10` there are 20 more bytes first: the number of the pixel format, the dimension, flags, the length of the array and more flags. The top row comes first. The full size is stored first, then the smaller ones, each half as wide and high, but at least 1.

Packed pictures are cut into blocks of 4 × 4 pixels, from left to right and top to bottom; pictures whose sides aren't a multiple of 4 are filled up.

- **DXT1** (BC1), 8 bytes: two colours of 16 bits (5 red, 6 green, 5 blue, from the highest bit), then 2 bits per pixel, starting with the lowest bits for the first pixel. 0 and 1 are the two colours. If the first, taken as a number, is larger than the second, 2 is (2 × first + second) / 3 and 3 is (first + 2 × second) / 3. If not, 2 is the middle and 3 is black and clear.
- **DXT3** (BC2), 16 bytes: 4 bits of alpha per pixel, then a block as in DXT1, always with four colours.
- **DXT5** (BC3), 16 bytes: a block of alpha as in ATI1 below, then the colours as in DXT3.

### ATI1 and ATI2 (3Dc)

From Wikipedia. The picture is cut into blocks of 4 × 4 pixels. A block of one value has 8 bytes: the two ends of a range, one byte each, and 3 bits for each pixel, which choose one of 8 steps between them, starting with the lowest bits. 0 and 1 are the two ends. If the first is larger than the second, 2 to 7 are six steps from the first to the second; if not, 2 to 5 are four steps, 6 is 0 and 7 is 255. 3Dc stores two such blocks, for two directions, so 16 bytes in all. The third direction is worked out from the other two.

## Open questions and notes

- ImageMagick's table covers DXT1, DXT3, DXT5, BC5, BC7 and plain pixels

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DirectDraw_Surface>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DirectDraw_Surface), CC0
- [gdal: `doc/source/drivers`](https://github.com/OSGeo/gdal/blob/2b32022584f4f12457f58e9615edcdf39133e38a/doc/source/drivers)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/ddsMIPChain.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/ddsMIPChain.js)
- [dexvert: `src/format/image/dds.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/dds.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 119
- [im: `coders/dds.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/dds.c)
- [Microsoft: Programming Guide for DDS](https://learn.microsoft.com/en-us/windows/win32/direct3ddds/dx-graphics-dds-pguide)
- <https://raw.githubusercontent.com/python-pillow/Pillow/bae84201e5887786e93671b28bba807e5362787a/src/PIL/DdsImagePlugin.py>
- [Wikipedia: 3Dc](https://en.wikipedia.org/wiki/3Dc)
- [payday2-bundle-webdav](https://github.com/kythyria/payday2-bundle-webdav/blob/3d686d4c81ac97035d20d9de82697f79c7c39404/README.md)
- [Steam forum on PAYDAY 2 textures](https://steamcommunity.com/app/218620/discussions/15/624076851303585945)
