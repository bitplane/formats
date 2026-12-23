---
id: radiance-hdr
name: "Radiance HDR"
also_known_as: []
kinds: ["raster"]
extensions: ["hdr", "rgbe", "xyze", "pic", "rad"]
mime_types: ["image/vnd.radiance"]
platforms: []
developers: []
first_released: "~1989"
date_basis: "estimate, with a sourced limit of >=1985"
registry_ids:
  just_solve: "Radiance HDR"
  pronom: ["fmt/591"]
  wikidata: []
  loc: []
  dexvert: ["radiance"]
opened_by: "library"
status: draft
needs: ["date", "versions"]
---

# Radiance HDR

Radiance HDR, also known as RGBE or Radiance Picture, is raster image file format associated with the Radiance (or RADIANCE) lighting simulation software by Greg Ward. It supports high dynamic range imaging, and may have been one of the first formats to do so.

## How to recognise it

The official filename extensions are .pic, .hdr, .rgbe, and .xyze. Some third-party applications use .rad, though that conflicts with [Radiance Scene Description](https://fileformats.archiveteam.org/wiki/Radiance_Scene_Description) format. Some sources say that .img is also used.

Files are supposed to begin with an ASCII signature of "`#?RADIANCE`". However, some apparently begin with "`#?RGBE`" instead, and some have no signature line at all. Note that some of Radiance's other file formats also use the "`#?RADIANCE`" signature.

Names other tools give it: `Radiance RGBE Image Format`, `Radiance HDR image data`, `Radiance High Dynamic Range bitmap`, `piped hdr sequence (hdr_pipe)`, `HDRI :hdri:`, `image/vnd.radiance`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Radiance RGBE Image Format | not given | [fmt/591](https://pronom.nationalarchives.gov.uk/fmt/591) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| image-rs | reads and writes |
| ffmpeg | decodes the picture |
| OIIO | decodes the picture |
| abydosconvert | decodes the picture |
| pfsconvert | separate converter |
| ImageMagick (via dexvert) | separate converter |
| iconvert | separate converter |
| GIMP | separate converter |
| XnView | named in its format list, depth unknown |
| noesis (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Radiance source code](http://radsite.lbl.gov/radiance/dist/)
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) (format named "HDR")
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [pfstools](http://pfstools.sourceforge.net/index.html)
- [abydos](http://snisurset.net/code/abydos/)
- [HDR Software](http://www.hdrlabs.com/tools/links.html)

## Documentation

- <http://radsite.lbl.gov/radiance/refer/filefmts.pdf> ("Picture" file format)

### More links

- [Radiance web site](http://radsite.lbl.gov/radiance/)
- [RGBE image format](https://en.wikipedia.org/wiki/RGBE_image_format)
- [Radiance](https://en.wikipedia.org/wiki/Radiance_%28software%29)
- [Media type registration](http://www.iana.org/assignments/media-types/image/vnd.radiance)

## Samples

- [HDR Image Gallery](http://pfstools.sourceforge.net/hdr_gallery.html) (also [here](http://sourceforge.net/p/pfstools/code/HEAD/tree/webpage/trunk/hdr_gallery/))
- <http://radsite.lbl.gov/radiance/pub/pics/index.html>
- [dexvert samples: radiance](https://sembiance.com/fileFormatSamples/image/radiance/)

## Original software

None recorded yet.

## Related formats

- [JPEG-HDR](../j/jpeg-hdr.md)
- [packPNM](../p/packpnm.md)
- [Radiance Scene Description](https://fileformats.archiveteam.org/wiki/Radiance_Scene_Description)

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

Each pixel is encoded as four bytes: three color values (RGB or XYZ), and a shared exponent.

There are at least two versions of the format. The documentation for the ra_rgbe utility says "The file format for RADIANCE pictures was changed between release 1.4 and release 2.0."

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Radiance_(software)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Radiance_HDR), CC0
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [oiio](https://github.com/AcademySoftwareFoundation/OpenImageIO)
- [dexvert: `src/format/image/radiance.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/radiance.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 180
