---
id: palm-database-imageviewer
name: "Palm Database ImageViewer"
also_known_as: []
kinds: ["raster"]
extensions: ["pdb"]
mime_types: []
platforms: ["Palm OS"]
developers: []
first_released: "~1997"
date_basis: "sourced"
registry_ids:
  just_solve: "Palm Database ImageViewer"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["palmDatabase"]
opened_by: "library"
status: researched
needs: ["versions", "specification"]
---

# Palm Database ImageViewer

Palm Database ImageViewer format is a type of [Palm OS Database](https://fileformats.archiveteam.org/wiki/Palm_OS_Database) file. It contains a bitmap image, and is associated with the Image Viewer III application.

It is also known as FireViewer format, and maybe also TinyViewer format.

It supports at least grayscale images with 2, 4, or 16 gray shades. Images may be uncompressed, or use [RLE](https://fileformats.archiveteam.org/wiki/Run-length_encoding) compression.

## How to recognise it

ASCII characters `vIMGView` appear at file offset 60.

Names other tools give it: `Palm FireViewer bitmap`, `FireViewer/ImageViewer PalmOS document`, `Palm Pilot bitmap`, `deark: palmdb (Palm Database ImageViewer)`, `Palm Pilot Image :palm:`.

## Versions and variants

The header has a field that may be a version number. The ArchiveTeam wiki notes signs of other, quite different versions, but nobody has described them.

## What opens it

| Program | What it does |
|---|---|
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| ImageMagick | reads and writes |
| deark | decodes the picture |
| netpbm pdbimgtopam | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [imgvtopgm/imgvtopnm](https://sourceforge.net/projects/imgvtopgm/)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

None found yet.

## Samples

- <http://cd.textfiles.com/pdasoftware/PILOT/> ...
  - E.g. [TRAVEL/](http://cd.textfiles.com/pdasoftware/PILOT/TRAVEL/), [ELECTRON/](http://cd.textfiles.com/pdasoftware/PILOT/INFO/ELECTRON/)
- [imgvtopgm-2.0.tar.gz](https://sourceforge.net/projects/imgvtopgm/) → samples/*.pdb
- [MemoWare](https://web.archive.org/web/20121227075221/http://www.memoware.com/) (archived copy) → [Advanced search](https://web.archive.org/web/20130114101615/http://memoware.com/?screen=advanced_search) (archived copy) → Search for "FireViewer" or "TinyViewer" format
- [dexvert samples: palmDatabase](https://sembiance.com/fileFormatSamples/image/palmDatabase/)

## Original software

- Image Viewer III, also called FireViewer (Palm OS). No copy was looked for.

## Related formats

- [Palm bitmap](../p/palm-bitmap.md): the system's own bitmap; not used inside this format

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Discussion

The ImageViewer format has been decoded fairly completely, but as far as we can tell, no one has ever bothered to write any documentation about it – only source code. Note that it is not a wrapper for [Palm bitmap](../p/palm-bitmap.md) format.

The imgvtopnm software (also called imgvtopgm, apparently) by Eric Howe, released around 1997, is significant. See the README file in that software for information about its origins.

[Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm)'s code was derived from Howe's software. [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) also has source code for reading and writing this format.

### Format details

This section is based on guesswork, and source code whose correctness is unverified. It is incomplete, and may be incorrect. It does not necessarily apply if the "version_etc" field is greater than 1. There is evidence that other versions exist that are quite different.

The file is a [PDB](https://fileformats.archiveteam.org/wiki/Palm_OS_Database) file with certain characteristics. In the Palm database header, the type code is "vIMG", and the creator code is "View". There are 1 or 2 records: an "image" record, optionally followed by a "comment" record. The image record has its uniqueID field in the record list set to 0x6f8000. The comment record has uniqueID 0x6f8001.

#### Image record data segment

The image record's data segment consists of a 58-byte header, followed by the pixel data.

The starting offset N is the 32-bit integer usually found at file offset 78. N is usually 86 or 94.

| Offset | Type | Field | Observed values | Remarks |
|---|---|---|---|---|
| N+0 | char[32] | name |  | A name for the image. Same format as the main "database name" field at the beginning of the file, and usually a copy of that field. |
| N+32 | byte | version_etc |  | cmpr_meth := (version_etc & 0x07)cmpr_meth: 0=Uncompressed, 1=RLE |
| N+33 | byte | type |  | 0 = 2 bits/pixel grayscale2 = 4 bits/pixel grayscaleother (typically 0xff) = 1 bit/pixel grayscale |
| N+34 | byte[4] | reserved | 0 |  |
| N+38 | byte[4] | note | 0 |  |
| N+42 | uint16 | last_x | 0 |  |
| N+44 | uint16 | last_y | 0 |  |
| N+46 | byte[4] | reserved | 0 |  |
| N+50 | uint16 | anchor_x | 0xffff |  |
| N+52 | uint16 | anchor_y | 0xffff |  |
| N+54 | uint16 | width |  | The pixel dimensions of the image. |
| N+56 | uint16 | height |  |  |
| N+58 | bytes | pixel data |  | After decompression if necessary (see below), pixels are left-to-right, top-to-bottom. Rows are padded to the next byte boundary. A pixel value of 0 is white. |

##### RLE compression

The compressed data consists of a code byte, followed by one or more data bytes, followed by another code byte, and so on. To decompress:

| Code byte (N) | Instructions |
|---|---|
| N ≤ 128 | Emit the next N+1 bytes literally. |
| N ≥ 129 | Emit the next byte N−127 times. |

#### Comment record data segment

The comment data apparently consists entirely of the comment text, presumably using the [Palm OS character set](https://fileformats.archiveteam.org/wiki/Palm_OS_character_set).

## Open questions and notes

- There is no written specification. What is known comes from the source of imgvtopgm, from which the Netpbm code was made (ArchiveTeam wiki).

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Palm_Database_ImageViewer>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Palm_Database_ImageViewer), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 548
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/palmDatabase.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/palmDatabase.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 330
