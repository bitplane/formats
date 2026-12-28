---
id: rawzor
name: "Rawzor RWZ"
also_known_as: ["RWZ"]
kinds: ["camera raw"]
extensions: ["rwz"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Sachin Garg"]
first_released: "2008"
date_basis: "sourced: the makers' [note on the first public test version](https://web.archive.org/web/20080905070925/http://www.rawzor.com/blog/2008/09/02/first-beta-release-gui-speed-and-more/), 2 September 2008"
registry_ids:
  just_solve: "Rawzor"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "specification", "reverse engineering"]
---

# Rawzor RWZ

A camera raw file made smaller by Rawzor, a program for Windows and Mac OS X. Unpacking gives back the original file, byte for byte.

## How to recognise it

Begins with `rawzor`.

## Versions and variants

The header has two version numbers. The last test version known is 0.47, of February 2010.

## What opens it

| Program | What it does |
|---|---|
| ExifTool (open source) | reads the header and the facts from the packed raw file, not the picture |
| XnView, with a plug-in | opens the picture, says Wikipedia |
| RawTherapee 2.4 | the same |
| Konvertor | the same |
| Zoner Photo Studio, from version 12 | the same |
| FastPictureViewer, since March 2010 | the same |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ExifTool: Rawzor.pm](https://github.com/exiftool/exiftool/blob/e326221318b6a720bc2009e9594a32975968f3da/lib/Image/ExifTool/Rawzor.pm): the header and the packed facts
- The makers gave away a [developer kit](http://web.archive.org/web/20091221140215/http://www.rawzor.com/developers/) for Windows, Mac OS X and Linux (archived page)

## Samples

The makers' [page for developers](http://web.archive.org/web/20091221140215/http://www.rawzor.com/developers/) had two sets of five pictures: `samples_rawzored.zip` (52 MB; Canon, Nikon, Fuji and Olympus) and `samples2_rawzored.zip` (70 MB; Hasselblad, Epson, Imacon, Mamiya and Sinar). The web archive didn't keep them under these addresses.

## Original software

- Rawzor, a free test version for Windows and Mac OS X. The [archived home page](https://web.archive.org/web/20091017072124/http://www.rawzor.com/) shows version 0.45. The site now sells other services.
- [`rawzor_windows.zip`](http://web.archive.org/web/20091221140215/http://www.rawzor.com/downloads/rawzor_windows.zip), the test version for Windows, kept in the web archive

## Related formats

- [Nikon NEF](../n/nikon-nef.md): one of the many kinds of file that it packs, by the makers' [list](http://web.archive.org/web/20091018063256/http://www.rawzor.com/formats/) (archived copy)

## Technical specification

From ExifTool's source. The low byte comes first.

| Offset | Size | What it is |
|---|---|---|
| 0 | 6 | `rawzor` |
| 6 | 2 | version needed to unpack, times 100 |
| 8 | 2 | version that made the file, times 100 |
| 10 | 8 | size of this file |
| 18 | 8 | size of the original file |
| 26 | 12 | not used |
| 38 | 8 | offset of the packed facts |

At that offset are 44 bytes, then everything in the raw file apart from the picture, packed with bzip2. The 44 bytes say where the packed parts belong in the original file (four 64-bit offsets), then have 4 unused bytes, the size before packing and the size after.

How the picture itself is packed is not described.

## Open questions and notes

None recorded yet.

## Sources

- Date: [the makers' blog, 2 September 2008](https://web.archive.org/web/20080905070925/http://www.rawzor.com/blog/2008/09/02/first-beta-release-gui-speed-and-more/)
- [Archived home page](https://web.archive.org/web/20091017072124/http://www.rawzor.com/)
- <https://github.com/exiftool/exiftool/blob/e326221318b6a720bc2009e9594a32975968f3da/lib/Image/ExifTool/Rawzor.pm>
- <https://en.wikipedia.org/wiki/Rawzor>
- Checked against the [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Rawzor)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Rawzor compressed raw image)
