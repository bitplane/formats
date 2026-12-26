---
id: mustangpeak-thumbnail-album
name: "Mustangpeak thumbnail album"
also_known_as: ["UltraExplorer thumbnails", "Thumbnails.album"]
kinds: ["document, catalogue or container", "raster"]
extensions: ["album"]
mime_types: []
platforms: ["Windows"]
developers: ["Mustangpeak"]
first_released: "<=2006"
date_basis: "sourced limit: version 1.0 of the code unit is dated 7 August 2006"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples", "developer"]
---

# Mustangpeak thumbnail album

The small pictures of a folder, kept in one file, so that a file manager need not make them again. It belongs to the VirtualShellTools, a set of free building blocks for file managers written in Delphi. The free file manager UltraExplorer is built with them.

## How to recognise it

The usual file name is `Thumbnails.album`, in the folder it belongs to. There is no signature at the start. The first bytes are the length and then the path of the folder in UTF-16. Every entry begins with the text `1.0`, also in UTF-16.

## Versions and variants

- Version 1 is the only one the code accepts.
- The older code (VirtualShellTools 2.4.0) stores the size of each picture in 4 bytes. The code of today writes it in 8 bytes but still reads 4. So its own files can't be read back past the first picture, as far as the source shows. This was not tried.

## What opens it

| Program | What it does |
|---|---|
| VirtualShellTools (`VirtualThumbnails.pas`, Delphi) | reads and writes the file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The code that reads and writes the file, version 2.4.0](https://github.com/shangdawei/mustangpeakvirtualshelltools/blob/8a9973471081c01497c51cf919b78dfe14544f8b/Source/VirtualThumbnails.pas)
- [The same file as kept up by TurboPack](https://github.com/TurboPack/MustangpeakVirtualshellTools/blob/6712997a88b559b68fdd45788fd2d1799604021b/Source/VirtualThumbnails.pas)

## Samples

None recorded yet.

## Original software

VirtualShellTools by Mustangpeak. The thumbnail part was first written by Robert Lee.

## Related formats

- [Windows thumbnail cache](../w/windows-thumbnail-cache.md)
- [ThumbsPlus database](../t/thumbsplus-database.md)
- [XV thumbnail](../x/xv-thumbnail.md)

## Technical specification

All numbers have the low byte first. A text is a 32-bit count of characters followed by the characters in UTF-16, 2 bytes each.

### Start

| Field | Type |
| --- | --- |
| path of the folder | text |
| number of entries | 32-bit |
| version, 1 | 32-bit |
| width of the small pictures | 32-bit |
| height of the small pictures | 32-bit |

### One entry

| Field | Type |
| --- | --- |
| signature, `1.0` | text |
| full path of the file | text |
| date of the file | 64-bit floating point, a Delphi `TDateTime` |
| width of the full picture | 32-bit |
| height of the full picture | 32-bit |
| Exif data | text |
| comment | text |
| compressed, 0 or 1 | 32-bit |
| size of the small picture | 32-bit (see Versions) |
| the small picture | a whole [BMP](../b/bmp.md) file, or a [JPEG](../j/jpeg.md) file of quality 90 if compressed |

After the last entry the comments follow as plain text up to the end of the file.

### Where the files are
Either each folder has its own file, or all lie in one folder. In that case a file is named after the folder it describes: `Name.album`, then `Name.1.album` and so on. For a drive the letter is used. A list, `AlbumList.txt`, holds one line for each: `path of the folder=album file`.

## Open questions and notes

- Entries are sorted by file name. When a file is read, entries of files that no longer exist are dropped.
- That UltraExplorer uses this very file comes from a list of formats. Its README only says that it is built with this library. A web search found nothing more.
- Still to find: proof that UltraExplorer writes this file
- Still to find: files made with the later version of the code

## Sources

- [UltraExplorer, README](https://github.com/MustangPeakNG/UltraExplorer/blob/91707abebbd3abd9a03452e3167e5898533f26e6/README.md)
- [The code that reads and writes the file, version 2.4.0](https://github.com/shangdawei/mustangpeakvirtualshelltools/blob/8a9973471081c01497c51cf919b78dfe14544f8b/Source/VirtualThumbnails.pas)
- [The same file as kept up by TurboPack](https://github.com/TurboPack/MustangpeakVirtualshellTools/blob/6712997a88b559b68fdd45788fd2d1799604021b/Source/VirtualThumbnails.pas)
