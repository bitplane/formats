---
id: xv-thumbnail
name: "XV thumbnail"
also_known_as: []
kinds: ["raster"]
extensions: ["p7"]
mime_types: []
platforms: ["Unix", "X Window System"]
developers: ["John Bradley"]
first_released: "1992"
date_basis: "sourced: example with a date in the source of XV"
registry_ids:
  just_solve: "XV thumbnail"
  pronom: ["fmt/1497"]
  wikidata: []
  loc: []
  dexvert: ["xvThumbnail"]
opened_by: "library"
status: researched
needs: []
---

# XV thumbnail

XV thumbnail, also known as XV Visual Schnauzer format, is an image file format used by the XV image viewer for its thumbnail cache. The color format is 8 bits/pixel RGB 3-3-2.

Thumbnail files are normally written to a subdirectory named ".xvpics", and evidently use the same filename and extension as the full-size image file. The .p7 extension might be used artificially sometimes, if such a file has been moved out of the .xvpics directory, or created by other means.

## How to recognise it

Files begin with ASCII text "`P7 332`", followed by a newline.

Note that they could easily be misidentified as [PAM format](https://fileformats.archiveteam.org/wiki/PAM_(Portable_Arbitrary_Map)).

Names other tools give it: `XV thumbnail image data`, `Xv's Visual Schnauzer bitmap`, `XV visual schnauzer`.

## Versions and variants

There are two kinds: with a small picture, and with only the name of a built-in icon. PRONOM has one entry, [fmt/1497](https://pronom.nationalarchives.gov.uk/fmt/1497).

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads |
| netpbm xvminitoppm | decodes the picture |
| wuimg | decodes the picture |
| abydosconvert | decodes the picture |
| uniconvertor | separate converter |
| XnView | named in its format list, depth unknown |
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)
- [XV](https://web.archive.org/web/20130106032011/http://www.trilon.com/xv/) (archived copy)

## Documentation

- [XV: `xvbrowse.c`, line 4034](https://github.com/ingowald/updated-xv/blob/master/xvbrowse.c#L4034), the author's own description

## Samples

- [dexvert samples: xvThumbnail](https://sembiance.com/fileFormatSamples/image/xvThumbnail/)

## Original software

None recorded yet.

## Related formats

- [PBM, PGM and PPM](../p/pbm-pgm-ppm.md): the text header looks much the same

## Technical specification

The header is text. After `P7 332` come lines that start with `#`: the version of XV, the size and kind of the full picture, and `#END_OF_COMMENTS`. Then come the width, the height and the highest value, usually 255. The pixels follow, one byte each: three bits of red, three of green and two of blue.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://github.com/ingowald/updated-xv/blob/master/xvbrowse.c#L4034>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/XV_thumbnail), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/xvThumbnail.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/xvThumbnail.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 489
