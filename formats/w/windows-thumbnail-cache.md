---
id: windows-thumbnail-cache
name: "Windows thumbnail cache"
also_known_as: ["Thumbs.db", "thumbcache"]
kinds: ["raster"]
extensions: ["db"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "~2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Windows thumbnail cache"
  pronom: ["fmt/682"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# Windows thumbnail cache

Small previews of pictures and other files, which Windows keeps so that it can show folders faster. Older versions of Windows put a hidden file `Thumbs.db` into each folder. Windows Vista and later keep the previews of all folders in one place, in files named `thumbcache_*.db`.

## How to recognise it

- `Thumbs.db` is a Microsoft Compound File (`D0 CF 11 E0 A1 B1 1A E1`), like many others. The older kind has a part named `Catalog` inside.
- `thumbcache_*.db` files start with `CMMM`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Windows 2000 | 2000 | On NTFS disks the previews are kept with each file; `Thumbs.db` only on FAT32 | [Wikipedia](https://en.wikipedia.org/wiki/Windows_thumbnail_cache) |
| Windows Me and XP | not found | `Thumbs.db` in each folder; PRONOM's [fmt/682](https://pronom.nationalarchives.gov.uk/fmt/682) | as above |
| Windows Vista and later | not found | `thumbcache_*.db`, one file for each size, and an index; `Thumbs.db` only in shared network folders | as above |

## What opens it

| Program | What it does |
|---|---|
| deark | takes the previews out of `Thumbs.db`; does not read `thumbcache_*.db`; one odd kind of JPEG with four colours comes out with wrong colours |
| Thumbs Viewer | open source; reads `Thumbs.db` |
| Thumbcache Viewer | open source; reads `thumbcache_*.db` from Windows Vista to 11 |
| Vinetto | open source; reads `Thumbs.db`; the newer version for Python 3 also `thumbcache_*.db` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Windows_thumbnail_cache)
- [What do you (or should you do) with ‘thumbs.db’ and other hidden system files?](http://qanda.digipres.org/117/what-you-should-you-with-thumbs-and-other-hidden-system-files)
- [Developing a signature for thumbs.db](https://groups.google.com/forum/#!topic/droid-list/VMRCnzw71gc)
- [More discussion on identifying thumbs.db](https://groups.google.com/forum/#!msg/droid-list/VMRCnzw71gc/3CO40cUu2vcJ)
- [Thumbs.db – what are they for and why should I care?](http://digital-archiving.blogspot.co.uk/2017/03/thumbsdb-what-are-they-for-and-why.html)
- [Forensics Wiki article](https://forensics.wiki/thumbs.db/) (not checked: the site refuses automated readers)
- [AccessData: Thumbs DB files forensic issues](https://ad-pdf.s3.amazonaws.com/wp.Thumbs_DB_Files.en_us.pdf) (not checked)

## Samples

- [dexvert samples: windowsThumbDB](https://sembiance.com/fileFormatSamples/archive/windowsThumbDB/)

## Original software

None recorded yet.

## Related formats

- [Windows IconCache DB](../w/windows-iconcache-db.md): the same idea for icons
- [JPEG](../j/jpeg.md) and [PNG](../p/png.md): what most previews are

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

Thumbs.db format is undocumented, and fairly difficult to decode. Knowledge of [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File) format is a prerequisite. There are at least two different major thumbnail versions, which we'll call "original format" and "new format". There are an uncertain number of minor versions. Different thumbnail versions may be combined in the same file. Presumably, this can happen when Windows updates a file created by a different version of Windows.

Files that contain at least one "original format" thumbnail have a special stream named "Catalog", which contains the original filenames, and other information. One of the filenames may be the special name "{A42CD7B6-E9B9-4D02-B7A6-288B71AD28BA}". This is apparently the thumbnail for the folder as a whole. The thumbnail streams themselves have simple numeric names like "021", which are to be reversed and interpreted as a Catalog ID number (120, in this example).

Thumbnails in "new format" do not use a Catalog file. Instead, the streams have names like "256_79dea834bece3f6b", apparently containing a pixel size and a hash.

In all versions, the thumbnail streams do not contain just the embedded image file. Instead, they start with a header.

There are are at least three different image formats that a thumbnail may use:
- Standard [JFIF](../j/jfif.md) JPEG format
- A nonstandard RGBA format based on [JPEG](../j/jpeg.md) (At least, the [component ID numbers](../j/jpeg.md) suggest that the format is RGBA. Thumbs Viewer can display these images, and its author says it is CMYK.)
- [PNG](../p/png.md)

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Windows_thumbnail_cache), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 766
- [Wikipedia: Windows thumbnail cache](https://en.wikipedia.org/wiki/Windows_thumbnail_cache)
- [deark: `modules/cfb.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/cfb.c)
- [Thumbcache Viewer](https://thumbcacheviewer.github.io)
- [TrID definitions](https://mark0.net/soft-trid-e.html)
