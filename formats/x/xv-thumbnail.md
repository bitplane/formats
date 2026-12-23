---
id: xv-thumbnail
name: "XV thumbnail"
also_known_as: []
kinds: ["raster"]
extensions: ["p7"]
mime_types: []
platforms: []
developers: []
first_released: "~1993"
date_basis: "sourced"
registry_ids:
  just_solve: "XV thumbnail"
  pronom: ["fmt/1497"]
  wikidata: []
  loc: []
  dexvert: ["xvThumbnail"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# XV thumbnail

XV thumbnail, also known as XV Visual Schnauzer format, is an image file format used by the XV image viewer for its thumbnail cache. The color format is 8 bits/pixel RGB 3-3-2.

Thumbnail files are normally written to a subdirectory named ".xvpics", and evidently use the same filename and extension as the full-size image file. The .p7 extension might be used artificially sometimes, if such a file has been moved out of the .xvpics directory, or created by other means.

## How to recognise it

Files begin with ASCII text "`P7 332`", followed by a newline.

Note that they could easily be misidentified as [PAM format](https://fileformats.archiveteam.org/wiki/PAM_(Portable_Arbitrary_Map)).

Names other tools give it: `XV thumbnail image data`, `Xv's Visual Schnauzer bitmap`, `XV visual schnauzer`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| XV Thumbnail | not given | [fmt/1497](https://pronom.nationalarchives.gov.uk/fmt/1497) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads |
| netpbm xvminitoppm | decodes the picture |
| wuimg | decodes the picture |
| abydosconvert | decodes the picture |
| uniconvertor | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): pamtoxvmini, xvminitoppm
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)
- [XV](http://www.trilon.com/xv/)
- [wuimg](https://codeberg.org/kaleido/wuimg)

## Documentation

The format is described in a "THUMBNAIL FILE FORMAT" comment in the xvbrowse.c file from the XV source distribution (v3.10a, at least). (source: <https://github.com/ingowald/updated-xv/blob/master/xvbrowse.c#L4034>)

- Specification: <https://github.com/ingowald/updated-xv/blob/master/xvbrowse.c#L4034</ref>>

### More links

- [Documentation for XV's Visual Schnauzer feature](http://www.trilon.com/xv/manual/xv-3.10a/visual-schnauzer-1.html)

## Samples

- [dexvert samples: xvThumbnail](https://sembiance.com/fileFormatSamples/image/xvThumbnail/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/XV_thumbnail>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/XV_thumbnail), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/xvThumbnail.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/xvThumbnail.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 489
