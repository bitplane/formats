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
status: draft
needs: ["date", "versions", "specification"]
---

# ZoomBrowser Ex thumbnail cache

ZoomBrowser Ex thumbnail cache (ZbThumbnail.info) is a file output by Canon's [ZoomBrowser Ex](http://web.canon.jp/imaging/software/zbex5-e/) [image organizing](http://en.wikipedia.org/wiki/Image_organizer) application.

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

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [ZbThumbnail.info JPEG extractor code in Python](https://github.com/ross-spencer/zbthumbnail-extractor)
- [Canon ZoomBrowser Ex](http://usa.canon.com/cusa/consumer/standard_display/utility_browser)

## Samples

- Examples can be found by searching the web for ["index of" zbthumbnail](https://www.google.com/search?q=%22index+of%22+zbthumbnail).
- [dexvert samples: zoomBrowserExThumbnailCache](https://sembiance.com/fileFormatSamples/image/zoomBrowserExThumbnailCache/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Digital Preservation Notes

Documentation on the file is lacking but its purpose seems to be to support the display of image thumbnails in the Zoombrowser Ex application. Images are indexed and a lower resolution version created, and stored in the file, to be rendered as a thumbnail in the Zoombrowser window. ZbThumbnail files are created for each folder that is indexed by the tool. The file is created as a Windows 'hidden' file and its existence would not be known by the majority of users with a default configuration in Microsoft Windows. The file might contain information not elsewhere present in the Windows system. For example, even in a folder with no images, its existence suggests that images were once present and viewed using Zoombrowser Ex. 

Thumbnail files can be extracted from the object using forensic techniques and we can see what was once there and indexed. The file also seems to maintain a textual component, e.g. the corresponding file names for the images, and in some cases it seems that more file names exist than thumbnails. This is difficult to verify without an open specification for the object. The user would have little or no knowledge of this file, or its content.

This file supports ZoomBrowser Ex, an application independent to Microsoft Windows.

### Thumbnail Extraction

The majority of the payload of the object are the thumbnails themselves. The last byte of the file is the trailing bytes of the last plain-encoded [JPEG](../j/jpeg.md) thumbnail file (`0xFF 0xD9`). The images can be extracted by searching for the opening bytes of a JPEG (`0xFF 0xD8`) and reading the following bytes up to a corresponding footer - this process is then repeated for the entire file. 

Work needs to be done to understand if the file maintains a count of the number of objects one should be able to extract. 

Work also needs to be done to understand how to pair image objects with their corresponding file names.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ZoomBrowser_Ex_thumbnail_cache), CC0
- [dexvert: `src/format/image/zoomBrowserExThumbnailCache.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/zoomBrowserExThumbnailCache.js)
