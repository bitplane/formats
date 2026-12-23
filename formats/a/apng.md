---
id: apng
name: "APNG"
also_known_as: ["Animated Portable Network Graphics"]
kinds: ["animation"]
extensions: ["png"]
mime_types: ["image/vnd.mozilla.apng", "image/png", "image/apng"]
platforms: []
developers: ["Stuart Parmenter", "Vladimir Vukićević", "Mozilla"]
first_released: "2004"
date_basis: "sourced"
registry_ids:
  just_solve: "APNG"
  pronom: ["fmt/935"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: []
---

# APNG

APNG is an unofficial extension of the [PNG](../p/png.md) image format. It supports animation similar to animated [GIF](../g/gif.md). The Mozilla Corporation was involved in its development.

APNG files are valid PNG files. When an APNG file is viewed in a program that does not support the APNG extensions, it will appear as a still image chosen by the creator of the APNG file.

APNG supports 24-bit color and 8-bit transparency, whereas  GIF supports 256 colors per image palette and binary transparency.

## How to recognise it

A normal PNG file (`89 50 4E 47 0D 0A 1A 0A`) that has an `acTL` chunk before its first `IDAT` chunk. The extension is `.png`, sometimes `.apng`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| First specification | 27 August 2004 | Written for Mozilla's own animations | [Wikipedia](https://en.wikipedia.org/wiki/APNG) |
| PNG, third edition | 24 June 2025 | APNG becomes part of the PNG standard of the W3C | [Wikipedia](https://en.wikipedia.org/wiki/APNG), [W3C](https://www.w3.org/TR/png/#apng-frame-based-animation) |

PRONOM lists the format as [fmt/935](https://pronom.nationalarchives.gov.uk/fmt/935). The PNG group had voted against it in April 2007.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads and writes, with conditions |
| image-rs | reads |
| ffmpeg | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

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

## Original software

None recorded yet.

## Related formats

- [PNG](../p/png.md): the format it extends
- [MNG](../m/mng.md): the PNG group's own, more complex animation format
- [GIF](../g/gif.md): the format it was meant to replace

## Technical specification

From the PNG specification and Wikipedia. Three kinds of chunk are added to PNG:

- `acTL`: number of frames and of repeats
- `fcTL`: one for each frame, with its size, place, time on screen and how it is mixed with the picture before
- `fdAT`: like `IDAT`, but for the frames after the first, with a counter in front

Old programs skip these chunks and show the ordinary picture.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/APNG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/APNG), CC0
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [Wikipedia: APNG](https://en.wikipedia.org/wiki/APNG)
