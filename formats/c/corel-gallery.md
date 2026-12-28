---
id: corel-gallery
name: "Corel Gallery"
also_known_as: ["CorelFlow preview"]
kinds: ["vector"]
extensions: ["bmf", "gal"]
mime_types: []
platforms: ["Windows"]
developers: ["Corel"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "Corel Gallery"
  pronom: ["fmt/1413"]
  wikidata: []
  loc: []
  dexvert: ["corelGallery"]
opened_by: "nothing found"
status: researched
needs: ["specification", "reverse engineering"]
---

# Corel Gallery

Drawings from Corel Gallery, a collection of ready-made pictures that Corel sold from about 1993 on. The first version for Windows had 10,000 drawings in the BMF format; the one for the Macintosh used [PICT](../p/pict.md). Later versions used [CCX](../c/ccx-corel.md) or [CMX](../c/cmx.md) instead.

From Gallery 2 on, `.gal` files list groups of such drawings with small previews. They are Microsoft Compound Files, a kind of file that holds others.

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

### From the ArchiveTeam wiki

- [Gallery Software and Sample files](https://archive.org/details/Corel_Gallery_10000_Cliparts_for_Win31)
- [Gallery 3 Software and Sample files](https://archive.org/details/cg1000000disk01)

## Documentation

- [PRONOM: fmt/1413](https://pronom.nationalarchives.gov.uk/fmt/1413)

### More links

- [Corel GALLERY™ for Windows® (archived)](https://web.archive.org/web/19961219042623/http://www.corel.com/products/clipartandphotos/gallery1forpc/index.htm)
- [BMF Description](https://www.filedesc.com/en/file/bmf)
- [InfoWorld May 2, 1994](https://books.google.com/books?id=hDgEAAAAMBAJ&lpg=PA129&ots=SApe3kdXjG&dq=%22corel%20gallery%22&pg=PA129#v=onepage&q=%22corel%20gallery%22&f=false)
- [Twitter Gallery 1994 feed](https://twitter.com/Clipart1994bot)
- [Corel Ships Corel GALLERY 2](https://web.archive.org/web/19961219021934/http://www.corel.com/news/1995/march/march6.htm)
- [Corel First to Market with One Million Images (Gallery 3)](https://web.archive.org/web/19990203013033/http://www.corel.com/news/1998/august/1million.htm)

## Samples

- [ArtShow 6](https://archive.org/details/corel-art-show-6-1995) GAL examples found in ALBUMS subdirectry of ARTSHOW6 directory.
- [dexvert samples: corelGallery](https://sembiance.com/fileFormatSamples/image/corelGallery/)
- [CorelFLOW 2](https://archive.org/details/corel-flow-2-windows-1994): 1,470 `.bmf` drawings in the folder `CLIPART`, such as `AIRCRAFT/737PER.BMF`

## Original software

- [Corel Gallery Magic](https://archive.org/details/corel-gallery-magic-disc-2), for Windows 95
- [Corel Gallery 380,000](https://archive.org/details/Corel_Gallery_380000_Images_Corel_Corporation_1999) (1999)
- [Corel Gallery with 10,000 drawings](https://archive.org/details/Corel_Gallery_10000_Cliparts_for_Win31), for Windows 3.1
- [CorelFLOW 2](https://archive.org/details/corel-flow-2-windows-1994) (1994) for Windows, a program for diagrams with BMF clip art
- [Corel Gallery 1.0 for the Macintosh](https://archive.org/details/Corel_Gallery_v1.0_Macintosh_Version_1994) (1994)
- [Corel Gallery 2](https://archive.org/details/corel-gallery-2_202309) for Windows

None of them was opened for this page.

## Related formats

- [CCX](../c/ccx-corel.md) and [CMX](../c/cmx.md): what later versions used
- [CorelMOSAIC library](../c/corelmosaic-library.md): another way of Corel's to keep collections of drawings

## Technical specification

Only the start of a BMF file is understood. PNGCrushCS found 69 bytes of text in each of seven files, and after them the preview as an ordinary Windows picture ([BMP](../b/bmp.md) without its file header) of 96 × 96 pixels. The drawing itself follows, and no description of it was found.

## Open questions and notes

- XnView and TrID give the format other names, "Corel Flow" and "Corel Binary Material Format". The ArchiveTeam wiki found no evidence for either. The first name has a good reason, though: the clip art of CorelFLOW 2 is 1,470 `.bmf` files. CorelFLOW 3 has `.cmx` files instead.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Corel_Gallery>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Corel_Gallery), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 185
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 101
- <https://archive.org/details/corel-gallery-magic-disc-2>
- <https://archive.org/details/Corel_Gallery_380000_Images_Corel_Corporation_1999>
- <https://github.com/Hawkynt/PNGCrushCS/tree/d71e3ebfd2e1db695fcac0cf06757fd4875ea342/Hawkynt.FileFormats.Images/Formats/CorelGallery>
- [dexvert: `src/format/image/corelGallery.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/corelGallery.js)
- File lists of the discs of [CorelFLOW 2](https://archive.org/details/corel-flow-2-windows-1994) and [CorelFLOW 3](https://archive.org/details/corel-flow-3-windows-1995)
