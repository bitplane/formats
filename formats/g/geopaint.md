---
id: geopaint
name: "GeoPaint"
also_known_as: []
kinds: ["raster"]
extensions: ["cvt"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Berkeley Softworks"]
first_released: "1986"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: "GeoPaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# GeoPaint

geoPaint is a paint program included with the GEOS operating system. It has an associated raster graphics format. This article mainly covers the Commodore 64 version; there might be different geoPaint formats for other GEOS platforms.

geoPaint images use [VLIR](https://fileformats.archiveteam.org/wiki/GEOS_VLIR) format, so they are not ordinary files. On non-GEOS platforms, they must use a transfer format such as [Convert](https://fileformats.archiveteam.org/wiki/GEOS_Convert) or [D64](https://fileformats.archiveteam.org/wiki/D64).

## How to recognise it

On a Commodore disk the class name in the GEOS header is `Paint Image V1.0` or `Paint Image V1.1`. On other computers these files are found in disk images or in the transfer format CONVERT, whose files end in `.cvt` and have `PRG formatted GEOS file` at byte 30.

## Versions and variants

The Commodore 64 version is described here. Whether other GEOS computers use the same layout is not known.

## What opens it

| Program | What it does |
|---|---|
| [geosLib](https://github.com/karstenw/geosLib) (Python) | converts geoPaint pictures in CVT files and disk images to PNG |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GEOPAINT FILE FORMAT](http://zimmers.net/anonftp/pub/cbm/geos/programming/documents/geoPaint%20format.txt): full description
- [GeoPaint File Format](http://commodore64.wikispaces.com/GeoPaint+File+Format): the site has closed
- [geosLib.py](https://github.com/karstenw/geosLib/blob/95cf762acd4da26e86ead9dab582b51039d6b2c0/geosLib.py), functions `expandImageStream`, `imageband2PNG` and `convertGeoPaintFile`: a reader, also for the `.cvt` form
- [Apple GEOS Convert Format](https://github.com/cc65/wiki/wiki/Apple-GEOS-Convert-Format), cc65 wiki: how the transfer form of the Apple II version differs

## Samples

- <http://zimmers.net/anonftp/pub/cbm/geos/graphics/images/index.html>

## Original software

- GEOS for the Commodore 64

## Related formats

- [GEOS photo scrap and photo album](../g/geos-photo-scrap.md): pieces of pictures from the same system

## Technical specification

A page is 640 × 720 pixels. The file is a VLIR file, the GEOS kind of file with separate parts. It has 45 parts, one for every 16 lines, from top to bottom. An empty part has the mark `00 FF` in the list of parts instead of a place on the disk.

Each part is packed on its own. Unpacked it has 1,448 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 640 | pixels of the upper row of 80 squares |
| 640 | 640 | pixels of the lower row |
| 1280 | 8 | zeros, left in by mistake in version 1.0 and kept |
| 1288 | 80 | colours of the upper row |
| 1368 | 80 | colours of the lower row |

A square has 8 × 8 pixels in 8 bytes, from its top line to its bottom line, with the highest bit on the left. The squares go from left to right. A colour byte belongs to one square: the high half is the colour of the 1 bits and the low half that of the 0 bits, out of the 16 colours of the Commodore 64.

**Packing**. A code byte says what follows:

| Code | Meaning |
|---|---|
| 00 | end of the part |
| 01 to 3F | copy this many bytes |
| 41 to 7F | write the next 8 bytes (one square) this many times, less 40h |
| 81 to FF | write the next byte this many times, less 80h |

40 and 80 are not valid. (Codes in hexadecimal.) This isn't the packing of [photo scraps](../g/geos-photo-scrap.md).

A second description in the same text leaves out the 8 zeros and says 1,440 bytes. It also calls the packing the usual one for GEOS pictures, which doesn't fit the table of the first. geosLib reads parts with and without them. If the colours are missing, it takes `BF` for every square.

**The `.cvt` file**, by geosLib's reader. It starts with the file's directory entry, in which byte 21 is 1 for a VLIR file, and the text at byte 30. The list of parts is at 1FCh, with 2 bytes for each of 127 parts: the number of blocks of 254 bytes, and how far the last one is filled (number of bytes + 1). In files that lack the `V1.0` after `file`, geosLib takes the length as the first number × 254 + the second. `00 FF` is an empty part and `00 00` the end. The parts follow from 2FAh on, each filled up to whole blocks in the usual kind. The Apple II version of GEOS has another transfer form, with blocks of 512 bytes, described in the cc65 wiki.

## Open questions and notes

PNGCrushCS reads plain lines of pixels, not the real file structure.

## Sources

- Date: <https://en.wikipedia.org/wiki/GEOS_(8-bit_operating_system)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GeoPaint), CC0
- <https://github.com/karstenw/geosLib>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 170
- <http://zimmers.net/anonftp/pub/cbm/geos/programming/documents/geoPaint%20format.txt>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/GeoPaint`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/GeoPaint)
- [GeoPaint File Format](http://commodore64.wikispaces.com/GeoPaint+File+Format)
- [geosLib.py](https://github.com/karstenw/geosLib/blob/95cf762acd4da26e86ead9dab582b51039d6b2c0/geosLib.py)
- [Apple GEOS Convert Format](https://github.com/cc65/wiki/wiki/Apple-GEOS-Convert-Format)
