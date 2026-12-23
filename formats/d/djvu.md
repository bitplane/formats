---
id: djvu
name: "DjVu"
also_known_as: []
kinds: ["raster"]
extensions: ["djvu"]
mime_types: ["image/vnd.djvu"]
platforms: []
developers: []
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: "DjVu"
  pronom: ["fmt/255", "fmt/318"]
  wikidata: []
  loc: []
  dexvert: ["djvuBitmap"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# DjVu

DjVu is a multi-layer raster image file format for digital documents. It was originally developed at AT&T Labs, and is commonly used in book digitization, for example by the Internet Archive.

DjVu documents may include a plain text layer (e.g. from OCR), as well as other data such as a document outline, so the format can serve some of the same purposes as [PDF](https://fileformats.archiveteam.org/wiki/PDF).

## How to recognise it

Files begin with ASCII characters "`AT&TFORM`".

At offset 12 should be a tag indicating the specific file type. For DjVu v3, the possibilities are "`DJVM`", "`DJVU`", "`DJVI`", and "`THUM`".

There is an extension of DjVu called Secure DjVu. Secure DjVu files begin with "`SDJV`".

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| DjVu File Format | not given | [fmt/255](https://pronom.nationalarchives.gov.uk/fmt/255) |
| Secure DjVU | not given | [fmt/318](https://pronom.nationalarchives.gov.uk/fmt/318) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads, with conditions |
| ddjvu | separate converter |
| XnView | needs a closed or Windows-only part |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [DjVuLibre](http://djvu.sourceforge.net/): Viewers, tools, C++ reference library
- [Viewers & Plug-ins](http://www.djvu.org/resources/)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)

## Documentation

- [DjVu v3 Reference](http://www.djvu.org/docs/DjVu3Spec.djvu) (requires DjVu plug-in)
- [DjVu 1999-04-29 (v2) Reference](http://sourceforge.net/p/djvu/djvulibre-git/ci/master/tree/doc/djvu2spec.djvu?format=raw) (requires DjVu plug-in)
- [Secure DjVu Specification](http://web.archive.org/web/20130121032015/<http://www.celartem.com/product/doc/specs/sdjvuspec.djvu)> (requires DjVu plug-in)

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

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

Files have a 4-byte preamble. The rest of the file uses [IFF](https://fileformats.archiveteam.org/wiki/IFF) format.

## Open questions and notes

- pillow-netpbm's list has no DjVu entry, and the older DjvuRleImagePlugin does not work with Pillow 10.1 or later

## Sources

- Date: <https://www.wikidata.org/wiki/Q334677>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DjVu), CC0
- [dexvert: `src/format/image/djvuBitmap.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/djvuBitmap.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 121
- <https://pillow.readthedocs.io/en/latest/handbook/third-party-plugins.html>
