---
id: palm-photos
name: "Palm Photos database"
also_known_as: ["Zire 71 photo database", "PhotosDB-Foto"]
kinds: ["raster"]
extensions: ["pdb", "db"]
mime_types: []
platforms: ["Palm OS"]
developers: ["Palm"]
first_released: "<=2003"
date_basis: "sourced limit: copyright year of the reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "second reader", "original software"]
---

# Palm Photos database

How the Photos program of the Palm Zire 71 kept its pictures. The photos are ordinary JPEG files, cut into pieces to fit a Palm database. A second database holds small previews, and on a memory card a file named `Album.db` lists the photos of a folder.

## How to recognise it

- The databases are Palm databases (PDB). The one with the previews has the type and creator `Foto` and the name `PhotosDB-Foto`.
- `Album.db` starts with `DBFH`.

## Versions and variants

- **Database of previews:** one record for each photo, with its size, times and a small JPEG picture
- **Database of one photo:** named after the photo, with `.jpg` at the end
- **`Album.db`:** in the folders under `/DCIM` on a memory card; no previews

## What opens it

| Program | What it does |
|---|---|
| [p5-Palm](https://github.com/gitpan/p5-Palm/blob/027c62ad3a4d36354854259bc9eac525699b3411/lib/ZirePhoto.pm) | Perl library with a module for these files, `Palm::ZirePhoto`; reads only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ZirePhoto.pm](https://github.com/gitpan/p5-Palm/blob/027c62ad3a4d36354854259bc9eac525699b3411/lib/ZirePhoto.pm), the module's source with its manual

## Samples

None recorded yet.

## Original software

The program Photos is part of the Palm Zire 71 itself. The discs that came with it are there; whether they have the program for the computer that belongs to it was not checked:

- [Palm Zire 71, both discs](https://archive.org/details/palm-zire-71-cds): files of March 2003; `Palm_Zire_71-CD1-Desktop_software.iso` has the folder `Palm Desktop`

## Related formats

- [Palm bitmap](../p/palm-bitmap.md): the pictures of the Palm OS system
- [Palm Database ImageViewer](../p/palm-database-imageviewer.md): pictures in Palm databases by another program

## Technical specification

Numbers have the high byte first. Times are seconds since the start of 1904. All of this comes from one reader.

**Record of the preview database**

| Offset | Bytes | Content |
|---|---|---|
| 0 | 4 | not used by the reader |
| 4 | 2 | width of the photo |
| 6 | 2 | height of the photo |
| 8 | 4 | time of the last change |
| 12 | 4 | size of the photo's JPEG file |
| 16 | 5 | not used |
| 21 | 2 | length of the name |
| 23 | 5 | not used |
| 28 | 4 | time when the photo was made |
| 32 | 4 | not used |
| 36 | 4 | length of the preview |
| 40 | | the preview, a JPEG picture of at most about 84 × 84 pixels |
| after it | | the name, without `.jpg` |

The record of a deleted photo is empty. The database starts with the usual list of Palm categories.

**Database of one photo.** Each record starts with 8 bytes, `DBLK` and the size of the piece. The rest is a piece of the JPEG file, mostly 4 KB. All pieces joined give the file.

**`Album.db`.** 16 bytes that start with `DBFH`, then 292 bytes for each photo:

| Offset | Bytes | Content |
|---|---|---|
| 0 | 256 | name, filled up with zeros |
| 256 | 4 | not used by the reader |
| 260 | 4 | time of the last change |
| 264 | 4 | time when the photo was made |
| 268 | 4 | size of the JPEG file |
| 272 | 8 | not used |
| 280 | 2 | width |
| 282 | 2 | height |
| 284 | 8 | not used |

**Notes.** A note that the user wrote stands behind the JPEG data: `NOTE`, 8 bytes, the text, zeros, `ARCPHOTOBASE` and 8 more bytes at the very end.

## Open questions and notes

- The module's manual expects the files of the Palm Tungsten to be the same, but doesn't say that this was tried.

## Sources

- [ZirePhoto.pm](https://github.com/gitpan/p5-Palm/blob/027c62ad3a4d36354854259bc9eac525699b3411/lib/ZirePhoto.pm)
- Developer: [Wikipedia: Zire Handheld](https://en.wikipedia.org/wiki/Zire_Handheld)
