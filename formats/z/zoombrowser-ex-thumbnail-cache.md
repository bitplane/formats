---
id: zoombrowser-ex-thumbnail-cache
name: "ZoomBrowser Ex thumbnail cache"
also_known_as: []
kinds: ["raster"]
extensions: ["info"]
mime_types: []
platforms: []
developers: ["Canon Inc."]
first_released: "~2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "ZoomBrowser Ex thumbnail cache"
  pronom: ["fmt/1496"]
  wikidata: ["Q28205475"]
  loc: []
  dexvert: ["zoomBrowserExThumbnailCache"]
opened_by: "open tool"
status: researched
needs: ["date", "reverse engineering"]
---

# ZoomBrowser Ex thumbnail cache

A hidden file named `ZbThumbnail.info`, with small previews of the pictures in a folder. ZoomBrowser EX, a program by Canon for sorting photos, writes one in each folder that it opens.

## How to recognise it

Files apparently begin with the ASCII signature "`zbex`".

Names other tools give it: `ZoomBrowser Ex thumbnails`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| ZoomBrowser Ex Thumbnail Cache | not given | [fmt/1496](https://pronom.nationalarchives.gov.uk/fmt/1496) |

## What opens it

| Program | What it does |
|---|---|
| foremost (file carver) | unpacks the pictures inside: JPEG thumbnails |
| zbthumbnail-extractor | unpacks the JPEG previews; written in Python |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. The wiki describes how to take out the previews.

## Samples

- Examples can be found by searching the web for ["index of" zbthumbnail](https://www.google.com/search?q=%22index+of%22+zbthumbnail).
- [dexvert samples: zoomBrowserExThumbnailCache](https://sembiance.com/fileFormatSamples/image/zoomBrowserExThumbnailCache/)

## Original software

None found.

## Related formats

- [JPEG](../j/jpeg.md): the format of the previews

## Technical specification

The file starts with `zbex`. The previews are complete JPEG files, one after another, and the last one ends the file. A program can find them by their first bytes (`FF D8`) and last bytes (`FF D9`). The file also has the names of the pictures, sometimes more names than previews. How names and previews belong together is not known.

The file can show which pictures were once in a folder, even when the pictures are gone.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ZoomBrowser_Ex_thumbnail_cache), CC0
- [dexvert: `src/format/image/zoomBrowserExThumbnailCache.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/zoomBrowserExThumbnailCache.js)
