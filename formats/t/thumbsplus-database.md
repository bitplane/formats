---
id: thumbsplus-database
name: "ThumbsPlus database"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["dat", "idx", "tud", "tux", "tdb", "td4", "tpdb8"]
mime_types: []
platforms: ["Windows"]
developers: ["Cerious Software"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "ThumbsPlus database"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["reverse engineering"]
---

# ThumbsPlus database

ThumbsPlus is an image file management and thumbnailing application for Windows. It was developed by Phillip Crews and Cerious Software, later by ThumbsPlus.com. Originally named ThumbsUp!, it was renamed to ThumbsPlus at version 2.

The name is sometimes written Thumbs+Plus. There's also a related product named ThumbsCD (or Thumbs+CD), which might use the same database formats.

Versions through 2.x are for Windows 3.x. Version 3+ is for 32-bit Windows. Major version numbers go up to at least 10.

## How to recognise it

TUD/DAT files start with bytes `be ba da be`.

TUX/IDX files start with `ed 3b be ba`.

## Versions and variants

| Versions | Files | Format |
|---|---|---|
| 1.01 | `.dat`, `.idx` | its own |
| 1.3 to 2.x | `.tud`, `.tux` | the same as before |
| 3 and later | `.tdb`, `.td4` and others | a database such as Access |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| deark (versions 1 and 2) | takes the small pictures out of `.tud` files; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ThumbsUp v1.01](http://cd.textfiles.com/pier03/047/thumbs10.zip)
- [ThumbsUp v1.3d](http://cd.textfiles.com/cream03/screen/thumbs.zip)
- [ThumbsUp v1.4](http://cd.textfiles.com/nopv13/026A/THUMBS14.ZIP)
- [ThumbsPlus v2.0e](http://cd.textfiles.com/swextrav8/swextrav8-6/win3/tp1620e.zip)
- [ThumbsPlus v3.0-S beta 2](http://cd.textfiles.com/cream11/cream11-01/image/tp30sb2.zip)
- [ThumbsPlus v4.0.2(?)](http://cd.textfiles.com/imagic3pak2/disk3/Image-Viewers/thmpls40_s.exe)

## Documentation

### More links

- [ThumbsPlus website](http://www.thumbsplus.com/)
  - [Database Support in ThumbsPlus](http://www.thumbsplus.com/databases.html)

## Samples

- [Holiday Collection](https://archive.org/details/WWHCOLLECTION) → /*.TU*
- [Media Plus.iso/viewers/thumbsup](https://discmaster.textfiles.com/browse/1184/Media%20Plus.iso/viewers/thumbsup)/*.tu*
- [dexvert samples: thumbsUpDatabase](https://sembiance.com/fileFormatSamples/archive/thumbsUpDatabase/)

## Original software

- [ThumbsPlus](https://archive.org/details/tucows_281092_ThumbsPlus) (2002), shareware for Windows, on archive.org

## Related formats

None known.

## Technical specification

For versions 1 and 2, low byte first. The `.dat` or `.tud` file has the number of pictures at 4 and the size of the file at 8, 4 bytes each. The first picture is at 16, and the others follow at once. Each has 96x72 pixels. It starts with 2 unknown bytes, the date and time of the original in the form of MS-DOS, the packed length (2 bytes each), 12 unknown bytes and its name, which ends with a zero. A byte below 236 is a pixel. Higher bytes start a run: the byte minus 233 is the count, and the next byte is the pixel. After 255 come the count, in a byte of its own, and the pixel. The 236 colours are fixed and not in the file; deark's source has them as `tppal`. The bottom line comes first. From [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c).

What the ArchiveTeam wiki says:

### Discussion

Version 1.01 (for example) stores image thumbnails and other data in a .dat file, with a companion .idx file. Versions 1.3 through 2.x use extensions .tud and .tux, though the formats appear to be the same as v1.01. These formats are presumably native to ThumbsPlus.

Versions 3.x and higher use third-party database formats such as [Access](https://fileformats.archiveteam.org/wiki/Access), with various filename extensions. (More research needed. It appears that v3 uses .tdb, and v4 uses .td4.)

Early versions may put the main database files (e.g. "thumbs.tud") in the user's "windows" directory, or in the ThumbsPlus installation directory.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ThumbsPlus_database>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ThumbsPlus_database), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- <https://archive.org/details/tucows_281092_ThumbsPlus>
