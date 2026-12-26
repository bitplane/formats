---
id: arcsoft-album-slide-show
name: "Arcsoft Album/Slide Show"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["abm", "sld"]
mime_types: []
platforms: ["Windows"]
developers: ["ArcSoft"]
first_released: "?2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Arcsoft Album/Slide Show"
  pronom: ["fmt/1833"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples"]
---

# Arcsoft Album/Slide Show

ArcSoft [PhotoStudio](https://fileformats.archiveteam.org/wiki/PSF_(PhotoStudio))/Impression/[PhotoBase](https://fileformats.archiveteam.org/wiki/PhotoBase) software often came bundled with digital cameras for simple image editing on Mac and Windows. (source: <https://en.wikipedia.org/wiki/ArcSoft>) (source: <https://en.wikipedia.org/wiki/PhotoImpression>) Albums of collected images could be created for easy organization. Software would store the path to each image in album in a format with extension ABM.

The files hold a list of pictures, not the pictures themselves.

## How to recognise it

Album files (`.abm`) begin with the text `PALM`. Slide show files (`.sld`) are said to have the same form. Other programs use both extensions, among them AutoCAD for `.sld`.

PhotoStudio 5.5 also has `.abm` files of a second kind, for its brushes, shapes, stamps and textures. They begin with the numbers 1, 3 and 0, 4 bytes each.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| ArcSoft Album and SlideShow Files for PhotoStudio and PhotoImpression | not given | [fmt/1833](https://pronom.nationalarchives.gov.uk/fmt/1833) |

## What opens it

| Program | What it does |
|---|---|
| ArcSoft PhotoStudio 5.5 (Windows) | has files of both kinds |

No open reader was found. The program was not run for this page.

## Documentation

None found yet.

## Samples

- [PhotoImpression 4 installer with ABM Samples](https://archive.org/download/photo-impression-4)
- [PhotoSuite Software](https://archive.org/details/ds-3868-3989)
- `Albums/Sample.abm` and the four files in `album-2` inside [PhotoStudio 5.5](https://archive.org/details/photo-studio-5.5)

## Original software

- [ArcSoft PhotoStudio 5.5](https://archive.org/details/photo-studio-5.5) (2005) for Windows. Five of its `.abm` files were opened, but not the program
- [PhotoImpression 4](https://archive.org/details/photo-impression-4), on archive.org. The package was not unpacked for this page.

## Related formats

- [ArcSoft PhotoStudio stamp](../p/photostudio-stamp.md)
- [ArcSoft PhotoStudio marker file](../p/photostudio-marker.md)

## Technical specification

What the ArchiveTeam wiki says:

### File Information

ABM Album Files begin with the ascii string `PALM` for the first four bytes.
SLD Slide Show Files have the same format (PhotoBase v2) and describe the slide show parameters. File is dependent on a slideshow.exe executable and referenced image files. (source: <https://archive.org/details/manualzz-id-1164777/page/n27/mode/2up>)

### Layout, from five files of PhotoStudio 5.5

This was worked out for this page. Numbers have the low byte first. A small picture is a Windows bitmap without the file header: a header of 40 bytes, then rows of blue, green and red from bottom to top.

**Album**, tested on one file (`Sample.abm`) with 21 pictures. All 21 small pictures were drawn, and the last one ends with the file.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PALM` |
| 4 | 4 | size of the file |
| 8 | 4 | number of pictures n |
| 12 | 4 | where the small pictures begin: 144 + n × 288 |
| 16 | 124 | name of the album, filled up with spaces and then zeros |
| 140 | 4 | 1 |
| 144 | n × 288 | a record for each picture |

A record:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the picture file |
| 8 | up to 128 | file name with its folder, such as `Samples\Sample01.jpg`, and a zero byte |
| 136 | up to 128 | caption, and a zero byte |
| 264 | 2 | 1 |
| 266 | 2 | bits for a pixel, 24 |
| 268 | 2 | width of the picture |
| 270 | 2 | height of the picture |
| 272 | 4 | where the small picture is, counted from the first one |
| 276 | 2 | width of the small picture |
| 278 | 2 | height of the small picture |
| 280 | 4 | size of the small picture in bytes. The last picture has 12 more bytes than it needs |

What follows a name in its field is left over from the memory of the program.

**Brushes, shapes, stamps and textures**, four files with 60, 31, 71 and 41 pictures:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | the numbers 1, 3 and 0 |
| 12 | 4 | number of pictures n |
| 16 | 8 | the numbers 14 and 0 |
| 24 | | name, such as `brush`. Two of the four files have none |
| 308 | n × 5444 | small pictures of 42 × 42 pixels (5,416 bytes with their header), each with 28 more bytes |
| 308 + n × 5444 | n × 632 + 6552 | names of the picture files, such as `brush\001.bmp`, and other data |

These sizes fit all four files exactly. The 28 bytes and most of the last part weren't worked out.

## Open questions and notes

- PRONOM names PhotoStudio and PhotoImpression as the programs that write the files; the wiki also names PhotoBase. Which versions do was not found.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Arcsoft_Album/Slide_Show), CC0
- [ArcSoft PhotoStudio 5.5](https://archive.org/details/photo-studio-5.5): five `.abm` files
