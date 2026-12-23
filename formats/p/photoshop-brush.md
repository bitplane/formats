---
id: photoshop-brush
name: "Photoshop brush"
also_known_as: []
kinds: ["raster"]
extensions: ["abr"]
mime_types: []
platforms: []
developers: []
first_released: "~1990"
date_basis: "sourced"
registry_ids:
  just_solve: "Photoshop brush"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["adobeBrush"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# Photoshop brush

Photoshop brush (ABR) is a file format used by [Adobe Photoshop](https://fileformats.archiveteam.org/wiki/Photoshop) for brushes (graphics, and information about brush behavior).

## How to recognise it

Names other tools give it: `Adobe Brush :abr:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GIMP | decodes the picture |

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
- [Photoshop Brushes (ABR) Specification](https://web.archive.org/web/20140107211448/<http://0xfeedface.org/~shawn/graphics/photoshop/abr/abr-spec.htm)> (from archive.org)

#### New format

- [Adobe Photoshop File Formats Specification](https://www.adobe.com/devnet-apps/photoshop/fileformatashtml/) (Defines some data structures used in ABR format, but does not describe the format itself.)

## Samples

- There are many websites offering Photoshop brushes for download. Some examples:
  - <http://fbrushes.com/>
  - <http://www.libertiny.com/brushportfolio/>
- [dexvert samples: adobeBrush](https://sembiance.com/fileFormatSamples/image/adobeBrush/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

There are at least two different ABR formats, which we'll call "old format" and "new format". The first two bytes of the file are the major version number.

#### Old format

Known major version numbers: 1, 2

This format is documented in old versions of the Photoshop file formats specification.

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

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Adobe_Photoshop>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Photoshop_brush), CC0
- <https://raw.githubusercontent.com/GNOME/gimp/master/app/core/gimpbrush-load.c>
