---
id: comic-book-archive
name: "Comic book archive (CBZ, CBR, CB7, CBT, CBA)"
also_known_as: ["CBZ", "CBR", "CB7", "CBT", "CBA", "Comic archive"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["cbz", "cbr", "cb7", "cbt", "cba"]
mime_types: []
platforms: ["any"]
developers: ["David Ayton"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Comic book archive (CBZ, CBR, CB7, CBT, CBA)

A comic as a set of pictures, one for each page, in an ordinary packed archive. Only the extension is special: it tells comic readers to show the pictures as a book.

## How to recognise it

The signature of the archive, and nothing but pictures in it, mostly also a `ComicInfo.xml`.

## Versions and variants

| Extension | Archive |
| --- | --- |
| `.cbz` | ZIP |
| `.cbr` | RAR |
| `.cb7` | 7z |
| `.cbt` | TAR |
| `.cba` | ACE |

## What opens it

| Program | What it does |
|---|---|
| - [MuPDF](https://mupdf.com/), [Okular](https://okular.kde.org/), [Evince](https://apps.gnome.org/Evince/) | show it |
| - [Calibre](https://calibre-ebook.com/) | shows and converts it |
| - CDisplayEx, MComix, SumatraPDF and many other readers | show it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Wikipedia, [Comic book archive](https://en.wikipedia.org/wiki/Comic_book_archive): description
- Anansi Project, [documentation of ComicInfo.xml](https://github.com/anansi-project/comicinfo/blob/99e1453a163c777b4b5320a68732f6f133ac7918/DOCUMENTATION.md) and [schema 2.0](https://github.com/anansi-project/comicinfo/blob/99e1453a163c777b4b5320a68732f6f133ac7918/schema/v2.0/ComicInfo.xsd)

## Samples

None recorded yet.

## Original software

- CDisplay by David Ayton, the first program for `.cbr`
- ComicRack, from which `ComicInfo.xml` comes

## Related formats

- [JPEG](../j/jpeg.md), [PNG](../p/png.md), [GIF](../g/gif.md), [BMP](../b/bmp.md)

## Technical specification

The archive holds the pages as JPEG or PNG, sometimes GIF, BMP or TIFF. Folders can stand for chapters. The order comes from the file names. The first picture is the cover.

**`ComicInfo.xml`** is optional. Its root element is `ComicInfo`, all parts can be missing:

| Elements | Meaning |
| --- | --- |
| `Title`, `Series`, `Number`, `Count`, `Volume` | the book and its place in the series |
| `Summary`, `Notes`, `Review`, `Genre`, `Web` | texts |
| `Year`, `Month`, `Day`, `Publisher`, `Imprint` | where and when it came out |
| `Writer`, `Penciller`, `Inker`, `Colorist`, `Letterer`, `CoverArtist`, `Editor` | people |
| `Characters`, `Teams`, `Locations`, `StoryArc` | contents |
| `PageCount`, `LanguageISO`, `Format`, `AgeRating` | further facts |
| `BlackAndWhite` | `Unknown`, `No`, `Yes` |
| `Manga` | `Unknown`, `No`, `Yes`, `YesAndRightToLeft` |
| `Pages` | a `Page` for each page |

A `Page` has these attributes:

| Attribute | Meaning |
| --- | --- |
| `Image` | number of the picture, must be there |
| `Type` | `FrontCover`, `InnerCover`, `Roundup`, `Story`, `Advertisement`, `Editorial`, `Letters`, `Preview`, `BackCover`, `Other`, `Deleted` |
| `DoublePage` | true for a picture that covers two pages |
| `ImageSize`, `ImageWidth`, `ImageHeight` | size in bytes and pixels |
| `Key`, `Bookmark` | texts |

Some programs put such facts into the comment of the ZIP file instead.

## Open questions and notes

- No rule for sorting the names was found. Readers can differ when numbers have no zeros in front.
- The archives themselves aren't described here.

## Sources

- Date: no source
- [Comic book archive](https://en.wikipedia.org/wiki/Comic_book_archive): also the maker
- [documentation of ComicInfo.xml](https://github.com/anansi-project/comicinfo/blob/99e1453a163c777b4b5320a68732f6f133ac7918/DOCUMENTATION.md)
- [schema 2.0](https://github.com/anansi-project/comicinfo/blob/99e1453a163c777b4b5320a68732f6f133ac7918/schema/v2.0/ComicInfo.xsd)
