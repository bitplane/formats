---
id: utah-rle
name: "Utah RLE"
also_known_as: []
kinds: ["raster"]
extensions: ["rle"]
mime_types: []
platforms: []
developers: []
first_released: "<=1987"
date_basis: "sourced"
registry_ids:
  just_solve: "Utah RLE"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["utahRLE"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# Utah RLE

Utah RLE (or URT RLE, or sometimes just RLE) is a raster image file format associated with the Utah Raster Toolkit software.

## How to recognise it

Files begin with signature bytes `0x52 0xCC`.

Names other tools give it: `Utah Raster Toolkit bitmap`, `RLE image data`, `Utah Raster :rle:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| ImageMagick | reads |
| netpbm rletopnm | decodes the picture |
| wuimg | decodes the picture |
| imconv (SDSC) | separate converter |
| ImageMagick (via dexvert) | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): rletopnm, pnmtorle (uses a fork of the Utah Raster Toolkit)
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) (format named "RLE"; read-only)
- Utah Raster Toolkit source code: [GraphicsMagick delegates](ftp://ftp.graphicsmagick.org/pub/GraphicsMagick/delegates/) → urt-*
- [Utah Raster Toolkit source code](ftp://ftp.uni-potsdam.de/pub/unix/graphics/imageprocessing/urt/)

## Documentation

- [Design of the Utah RLE format](http://www.martinreddy.net/gfx/2d/RLE.txt) (figure 2-1 and 2-2 are not included)

### More links

- [Utah Raster Toolkit documentation](http://www.cs.utah.edu/gdc/projects/urt/)
- [Utah RLE File Format Summary](https://www.fileformat.info/format/utah/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Encyclopedia of graphics file formats](https://archive.org/details/mac_Graphics_File_Formats_Second_Edition_1996/page/n943/mode/2up)

## Samples

- [urt-img.tar](ftp://ftp.uni-potsdam.de/pub/unix/graphics/imageprocessing/urt/urt-img.tar)
- [dexvert samples: utahRLE](https://sembiance.com/fileFormatSamples/image/utahRLE/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

A Utah RLE file contains the following entities, in this order. (Not all of them are present in every file.)
- Fixed 15-byte header
- Background color
- Color map
- Comments
- Pixel data

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Utah_RLE>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Utah_RLE), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/utahRLE.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/utahRLE.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 453
