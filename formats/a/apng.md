---
id: apng
name: "APNG"
also_known_as: []
kinds: ["animation"]
extensions: ["png"]
mime_types: ["image/vnd.mozilla.apng", "image/png", "image/apng"]
platforms: []
developers: []
first_released: "2004"
date_basis: "sourced"
registry_ids:
  just_solve: "APNG"
  pronom: ["fmt/935"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["versions"]
---

# APNG

APNG is an unofficial extension of the [PNG](../p/png.md) image format. It supports animation similar to animated [GIF](../g/gif.md). The Mozilla Corporation was involved in its development.

APNG files are valid PNG files. When an APNG file is viewed in a program that does not support the APNG extensions, it will appear as a still image chosen by the creator of the APNG file.

APNG supports 24-bit color and 8-bit transparency, whereas  GIF supports 256 colors per image palette and binary transparency.

## How to recognise it

Not recorded yet.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Animated Portable Network Graphics | not given | [fmt/935](https://pronom.nationalarchives.gov.uk/fmt/935) |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads and writes, with conditions |
| image-rs | reads |
| ffmpeg | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Tom's Editor](https://fileformats.archiveteam.org/wiki/Tom%27s_Editor) (it's an image editor so displays only the first frame)
- [Xelitan Image Viewer](https://fileformats.archiveteam.org/wiki/Xelitan_Image_Viewer)

## Documentation

- [APNG Specification](https://wiki.mozilla.org/APNG_Specification)
- [PNG specification § 4.9](https://www.w3.org/TR/png/#apng-frame-based-animation)

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/APNG)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [APNG Anime Maker, free software for creating APNG's](https://sites.google.com/site/cphktool/apng-anime-maker)

## Samples

- <http://littlesvr.ca/apng/samples.html>
- <http://people.mozilla.com/~dolske/apng/demo.html>

## Original software

None recorded yet.

## Related formats

- [MNG](../m/mng.md)

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Browser support

APNG is supported on Mozilla Firefox (Gecko layout engine) as of version 3.0 (June 17, 2008), Safari (WebKit layout engine) as of version 8.0 (October 16, 2014), and Chrome (Blink layout engine) as of version 59 (June 5, 2017). It's also supported on Firefox for Android and iOS Safari.

Blink layout engine based browsers like Google Chrome (pre version 59) and Opera (post version 15, pre version 46) require an add-on to render APNG files. 

It was supported natively on Opera (Presto layout engine) from version 9.5 (June 12, 2008) through version 12.17 (April 23, 2014). Support was re-added in version 46 (Jun 20, 2017) when the Blink layout engine added APNG support.

Microsoft Internet Explorer (Trident layout engine) does not support APNG.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/APNG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/APNG), CC0
- ffmpeg decoder/demuxer list
