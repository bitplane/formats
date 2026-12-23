---
id: djvu
name: "DjVu"
also_known_as: []
kinds: ["raster"]
extensions: ["djvu", "djv", "iw4", "iw44"]
mime_types: ["image/vnd.djvu"]
platforms: []
developers: ["AT&T Labs", "LizardTech"]
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: "DjVu"
  pronom: ["fmt/255", "fmt/318"]
  wikidata: []
  loc: []
  dexvert: ["djvuBitmap"]
opened_by: "library"
status: researched
needs: []
---

# DjVu

DjVu is a multi-layer raster image file format for digital documents. It was originally developed at AT&T Labs, and is commonly used in book digitization, for example by the Internet Archive.

DjVu documents may include a plain text layer (e.g. from OCR), as well as other data such as a document outline, so the format can serve some of the same purposes as [PDF](https://fileformats.archiveteam.org/wiki/PDF).

## How to recognise it

Files begin with ASCII characters "`AT&TFORM`".

At offset 12 should be a tag indicating the specific file type. For DjVu v3, the possibilities are "`DJVM`", "`DJVU`", "`DJVI`", and "`THUM`".

There is an extension of DjVu called Secure DjVu. Secure DjVu files begin with "`SDJV`".

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 to 19 | 1996 to 1999 | development versions at AT&T | [Wikipedia: DjVu](https://en.wikipedia.org/wiki/DjVu) |
| 20 ("DjVu 3") | April 1999 | several pages in one file | [Wikipedia: DjVu](https://en.wikipedia.org/wiki/DjVu) |
| 21 | September 1999 | new way to split a document over files; text layer | [Wikipedia: DjVu](https://en.wikipedia.org/wiki/DjVu) |
| 22 | April 2001 | page direction; colour for JB2 shapes | [Wikipedia: DjVu](https://en.wikipedia.org/wiki/DjVu) |
| 25 | May 2003 | bookmarks | [Wikipedia: DjVu](https://en.wikipedia.org/wiki/DjVu) |
| 26 | April 2005 | text and line notes; the latest | [Wikipedia: DjVu](https://en.wikipedia.org/wiki/DjVu) |
| Secure DjVu | not found | starts with `SDJV` | ArchiveTeam wiki |

PRONOM: DjVu [fmt/255](https://pronom.nationalarchives.gov.uk/fmt/255), Secure DjVu [fmt/318](https://pronom.nationalarchives.gov.uk/fmt/318). TrID also knows files that hold only one IW44 picture: `BM44` (grey) or `PM44` (colour) at offset 12.

## What opens it

| Program | What it does |
|---|---|
| DjVuLibre (GPL) | the original authors' reference library, viewers and tools; reads and writes |
| ImageMagick | reads, with conditions |
| XnView | needs a closed or Windows-only part |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [DjVu v3 Reference](http://www.djvu.org/docs/DjVu3Spec.djvu) (requires DjVu plug-in)
- [DjVu 1999-04-29 (v2) Reference](http://sourceforge.net/p/djvu/djvulibre-git/ci/master/tree/doc/djvu2spec.djvu?format=raw) (requires DjVu plug-in)
- [Secure DjVu Specification](http://web.archive.org/web/20130121032015/http://www.celartem.com/product/doc/specs/sdjvuspec.djvu) (requires DjVu plug-in)

### More links

- [DjVu.org](http://djvu.org/)
- [Overview](http://djvu.org/resources/whatisdjvu.php)
- [Wikipedia article](https://en.wikipedia.org/wiki/DjVu)
- [Media type registration](http://www.iana.org/assignments/media-types/image/vnd-djvu)

## Samples

- The Specifications documents listed above
- The DjVuLibre distributions include some DjVu files.
- [dexvert samples: djvuBitmap](https://sembiance.com/fileFormatSamples/image/djvuBitmap/)

## Original software

- [DjVuLibre](http://djvu.sourceforge.net/), open source; reads and writes

## Related formats

- [ILBM](../i/ilbm.md): same container (IFF), otherwise unrelated

## Technical specification

After `AT&T`, the file is an IFF file. A page (`FORM:DJVU`) starts with an `INFO` chunk: width, height, version, resolution, gamma and rotation. Other chunks hold the picture layers, the text, notes and bookmarks. A document of several pages is a `FORM:DJVM`.

## Open questions and notes

- pillow-netpbm's list has no DjVu entry, and the older DjvuRleImagePlugin does not work with Pillow 10.1 or later

## Sources

- Date: <https://www.wikidata.org/wiki/Q334677>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DjVu), CC0
- [dexvert: `src/format/image/djvuBitmap.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/djvuBitmap.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 121
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
- [Wikipedia: DjVu](https://en.wikipedia.org/wiki/DjVu)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (DjVu multi-page document)
