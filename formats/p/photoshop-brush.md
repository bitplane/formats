---
id: photoshop-brush
name: "Photoshop brush"
also_known_as: []
kinds: ["raster"]
extensions: ["abr"]
mime_types: []
platforms: []
developers: ["Adobe"]
first_released: "~1990"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: "Photoshop brush"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["adobeBrush"]
opened_by: "open tool"
status: researched
needs: []
---

# Photoshop brush

Photoshop brush (ABR) is a file format used by [Adobe Photoshop](https://fileformats.archiveteam.org/wiki/Photoshop) for brushes (graphics, and information about brush behavior).

## How to recognise it

There is no fixed signature in the old kind. The first two bytes are the version number, high byte first. In the new kind `8BIM` follows at offset 4.

## Versions and variants

| Version | What it holds | Source |
|---|---|---|
| 1, 2 | computed brushes (only settings) and sampled ones (a grey picture) | ArchiveTeam wiki |
| 6 (sub-versions 1, 2) | tagged blocks: brush pictures, patterns, settings | same |
| 7 | the same | same |
| 10 | GIMP's source treats it like version 6 | [GIMP: `gimpbrush-load.c`](https://github.com/GNOME/gimp/blob/233bea6bac344e16e7d70f4cee4d2356c072d529/app/core/gimpbrush-load.c) |

## What opens it

| Program | What it does |
|---|---|
| GIMP | reads the brush pictures of versions 1, 2, 6 and 10; skips computed brushes and the brush settings; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Adobe Photoshop](https://fileformats.archiveteam.org/wiki/Adobe_Photoshop)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [ABR2GBR](http://www.sunnyspot.org/gimp/tools.html) - Most likely only supports old format

## Documentation

#### Old format

- [Photoshop File Formats Specification V6.0 Release 2](ftp://ftp.buerliag.ch/pub/Documentation/Adobe/Photoshop/ps6ffspecsv2.pdf)
- [Photoshop Brushes (ABR) Specification](https://web.archive.org/web/20140107211448/http://0xfeedface.org/~shawn/graphics/photoshop/abr/abr-spec.htm) (from archive.org)

#### New format

- [Adobe Photoshop File Formats Specification](https://www.adobe.com/devnet-apps/photoshop/fileformatashtml/) (Defines some data structures used in ABR format, but does not describe the format itself.)

## Samples

- There are many websites offering Photoshop brushes for download. Some examples:
  - <http://fbrushes.com/>
  - <https://web.archive.org/web/20121228162418/http://www.libertiny.com/brushportfolio/> (archived copy)
- [dexvert samples: adobeBrush](https://sembiance.com/fileFormatSamples/image/adobeBrush/)

## Original software

None recorded yet.

## Related formats

- [GIMP brush](../g/gimp-brush.md): another program's brush format
- [PSD](../p/psd.md): the new kind uses the same tagged blocks
- [Photoshop Color Swatches](../p/photoshop-color-swatches.md) and [Photoshop Gradient](../p/photoshop-gradient.md): other sets for the program

## Technical specification

What the ArchiveTeam wiki says:

### Format details

There are at least two different ABR formats, which we'll call "old format" and "new format". The first two bytes of the file are the major version number.

#### Old format

Known major version numbers: 1, 2

This format is documented in old versions of the Photoshop file formats specification.

As GIMP reads it, high byte first: the version and the number of brushes (2 bytes each). Each brush has a kind (2 bytes: 1 computed, 2 sampled) and its length (4). A sampled brush goes on with an unknown number (4), the spacing (2), in version 2 a name (its length in 4 bytes, then 2 bytes for each character), smoothing (1), a rectangle in 2-byte numbers and again in 4-byte numbers (top, left, bottom, right), the bits per pixel (2), the packing (1) and the pixels. With packing 1, the packed length of each row comes first (2 bytes each), then the rows, packed with PackBits.

#### New format

Known major version numbers: 6, 7

This format is not publicly documented by Adobe.

Some guesses about the format: Minor version number is at offset 2. This signature "8BIM" appears at offset 4; it and the rest of the file constitute a series of tagged blocks (the basic structure of which is publicly documented). The known block types are 'samp', 'patt', and 'desc'. See below for some information about the 'samp' block. The format of 'patt' is the same as that of 'Patt' (which is publicly documented). The 'desc' block contains a descriptor.

##### 'samp' block

This information is based on guesswork, and may not be correct.

The 'samp' block contains a series of items.

v6.1 item:

| Type | Observed values | Contents |
|---|---|---|
| uint32 |  | Length of the remainder of this item, excluding padding |
| Pascal string |  | ID |
| 8 bytes |  | Unknown |
| uint16 |  | Depth |
| 4×int32 |  | Rectangle (top, left, bottom, right) |
| uint16 |  | Depth |
| byte |  | Compression mode |
| bytes |  | Image data |
| bytes |  | 0 to 3 padding bytes, to make the item size a multiple of 4 |

v6.2 item:

| Type | Observed values | Contents |
|---|---|---|
| uint32 |  | Length of the remainder of this item, excluding padding |
| Pascal string |  | ID |
| 2 bytes | `00 01` | Unknown |
| 2 bytes | `00 00` | Unknown |
| virtual memory array list |  |  |
| bytes |  | 0 to 3 padding bytes, to make the item size a multiple of 4 |

## Open questions and notes
- GIMP skips 47 bytes after the length of a v6.1 item and 301 bytes after that of a v6.2 item, and then reads the rectangle, the depth, the packing and the pixels as in v6.1. It reads 16-bit pixels with the low byte first, though all other numbers have the high byte first. That may be a slip.

- The date is that of Photoshop 1.0. No source was found for the first version that saved brushes to a file.

## Sources

- Date: <https://en.wikipedia.org/wiki/Adobe_Photoshop>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Photoshop_brush), CC0
- <https://raw.githubusercontent.com/GNOME/gimp/233bea6bac344e16e7d70f4cee4d2356c072d529/app/core/gimpbrush-load.c>
- <https://github.com/GNOME/gimp/blob/233bea6bac344e16e7d70f4cee4d2356c072d529/app/core/gimpbrush-load.c>
