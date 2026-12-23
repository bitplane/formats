---
id: corel-gallery
name: "Corel Gallery"
also_known_as: ["CorelFlow preview"]
kinds: ["vector"]
extensions: ["bmf", "gal"]
mime_types: []
platforms: []
developers: []
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "Corel Gallery"
  pronom: ["fmt/1413"]
  wikidata: []
  loc: []
  dexvert: ["corelGallery"]
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "reverse engineering"]
---

# Corel Gallery

Corel Gallery was a vector clipart product released by Corel around 1993-94. The first version came loaded with 10,000 clipart files in the BMF format on the PC and the [PICT](../p/pict.md) format on the Macintosh. The proprietary BMF format meant you had to use the included Gallery software to then copy & paste into other applications or export into another format for use in your other documents. Later versions of Gallery used [.CCX](../c/ccx-corel.md) or [.CMX](../c/cmx.md) for the ClipArt format. (source: <https://web.archive.org/web/20001005011336/http://kb.corel.com/kbdocs/MISC/CLIPARTGALLERIESWIN/CLIPARTGALLERIESWIN_101559.htm)>

There are some references alleging the format is a Corel Flow image format, but no evidence to support. Also not to be confused with [other formats named BMF](https://fileformats.archiveteam.org/wiki/BMF).

It's not clear what BMF stands for. Some format lists say Binary Material Format, but that does not seem plausible.

Starting in Gallery 2, Corel used a .GAL format to reference groups of ClipArt. This [OLE](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File) container referenced multiple .CMX or .CCX files and their thumbnails.

## How to recognise it

BMF files headers all begin with ascii "`@CorelBMF\n\rCorel Corporation`".
In the OLE-based format, the first three directory entry names are often `_ITEM_`, `_DATA_` and `_INFO_`.
The names `_ALBUM_` and `_THUMBNAIL_` follow later.

Names other tools give it: `Corel Binary Material Format`, `Corel GALLERY Clipart`, `deark: corel_bmf`, `Corel Flow :cbmf:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Corel Gallery Clipart | BMF | [fmt/1413](https://pronom.nationalarchives.gov.uk/fmt/1413) |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| deark | preview only |
| XnView | preview only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Gallery Software and Sample files](https://archive.org/details/Corel_Gallery_10000_Cliparts_for_Win31)
- [Gallery 3 Software and Sample files](https://archive.org/details/cg1000000disk01)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (can display the BMF preview image)
- [Structured Storage Viewer](http://www.mitec.cz/ssv.html) (can display structure and elements of OLE based gallery)

## Documentation

### More links

- [Corel GALLERY™ for Windows® (archived)](https://web.archive.org/web/19961219042623/<http://www.corel.com/products/clipartandphotos/gallery1forpc/index.htm)>
- [BMF Description](https://www.filedesc.com/en/file/bmf)
- [InfoWorld May 2, 1994](https://books.google.com/books?id=hDgEAAAAMBAJ&lpg=PA129&ots=SApe3kdXjG&dq=%22corel%20gallery%22&pg=PA129#v=onepage&q=%22corel%20gallery%22&f=false)
- [Twitter Gallery 1994 feed](https://twitter.com/Clipart1994bot)
- [Corel Ships Corel GALLERY 2](https://web.archive.org/web/19961219021934/<http://www.corel.com/news/1995/march/march6.htm)>
- [Corel First to Market with One Million Images (Gallery 3)](https://web.archive.org/web/19990203013033/<http://www.corel.com/news/1998/august/1million.htm)>

## Samples

- [ArtShow 6](https://archive.org/details/corel-art-show-6-1995) GAL examples found in ALBUMS subdirectry of ARTSHOW6 directory.
- [dexvert samples: corelGallery](https://sembiance.com/fileFormatSamples/image/corelGallery/)

## Original software

- Corel Gallery Magic, Corel Gallery 380,000; Windows; viewer; the format owner's own
- Where: Corel Gallery Magic on archive.org; Corel Gallery discs on archive.org
- Best starting point available: only a viewer or converter

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- deark and XnView show only the preview
- PNGCrushCS also reads only the thumbnail and says the drawing records are "not read here"
- XnView calls the same .bmf files "Corel Flow"

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Corel_Gallery>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Corel_Gallery), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 185
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 101
- <https://archive.org/details/corel-gallery-magic-disc-2>
- <https://archive.org/details/Corel_Gallery_380000_Images_Corel_Corporation_1999>
- <https://github.com/Hawkynt/PNGCrushCS/tree/main/Hawkynt.FileFormats.Images/Formats/CorelGallery>
- [dexvert: `src/format/image/corelGallery.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/corelGallery.js)
