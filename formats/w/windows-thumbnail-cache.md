---
id: windows-thumbnail-cache
name: "Windows thumbnail cache"
also_known_as: []
kinds: ["raster"]
extensions: ["db"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "~2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Windows thumbnail cache"
  pronom: ["fmt/682"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Windows thumbnail cache

Windows thumbnail cache (or Thumbs.db format) is a file format used by some versions of Microsoft Windows to store thumbnails of images and certain other file types. Thumbnails may be written to a file named `Thumbs.db` in the folder containing the image file, or to a file in a central location. The file format is based on [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File) format. Apparently the files can be of forensic interest as they sometimes contain references to deleted images.

In versions starting with Vista, separate thumbnail files are usually no longer used, with the thumbnails instead being stored in a centralized database at `\Users\%username%\AppData\Local\Microsoft\Windows\Explorer`. However, separate Thumbs.db files may still be created on network drives.

## How to recognise it

There seems to be no simple way to reliably identify a Thumbs.db file as such, just from its contents. Heuristics must be used. See the "Format details" section above.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Thumbs DB file | XP | [fmt/682](https://pronom.nationalarchives.gov.uk/fmt/682) |

## What opens it

| Program | What it does |
|---|---|
| deark (Thumbs.db) | unpacks the pictures inside: JPEG or PNG thumbnails; an RGBA variant is extracted but not converted |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Thumbs Viewer](https://thumbsviewer.github.io/)
- [Thumbcache Viewer](https://thumbcacheviewer.github.io/)
- [Vinetto](http://vinetto.sourceforge.net/)
- [Vinetto for python3](https://github.com/AtesComp/Vinetto)
- [deark](https://entropymine.com/deark/)

## Documentation

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Windows_thumbnail_cache)
- [Forensics Wiki article](https://forensics.wiki/thumbs.db/)
- [What do you (or should you do) with ‘thumbs.db’ and other hidden system files?](http://qanda.digipres.org/117/what-you-should-you-with-thumbs-and-other-hidden-system-files)
- [AccessData: THUMBS DB FILES FORENSIC ISSUES](https://ad-pdf.s3.amazonaws.com/wp.Thumbs_DB_Files.en_us.pdf)
- [Developing a signature for thumbs.db](https://groups.google.com/forum/#!topic/droid-list/VMRCnzw71gc)
- [More discussion on identifying thumbs.db](https://groups.google.com/forum/#!msg/droid-list/VMRCnzw71gc/3CO40cUu2vcJ)
- [Thumbs.db – what are they for and why should I care?](http://digital-archiving.blogspot.co.uk/2017/03/thumbsdb-what-are-they-for-and-why.html)

## Samples

- [dexvert samples: windowsThumbDB](https://sembiance.com/fileFormatSamples/archive/windowsThumbDB/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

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
