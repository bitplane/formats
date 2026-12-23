---
id: vips
name: "VIPS"
also_known_as: ["libvips image"]
kinds: ["raster"]
extensions: ["v"]
mime_types: []
platforms: []
developers: []
first_released: "~1993"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "VIPS"
  pronom: ["fmt/1811"]
  wikidata: []
  loc: []
  dexvert: ["vips"]
opened_by: "library"
status: researched
needs: ["date"]
---

# VIPS

The own format of libvips, a library for very large pictures. The library grew out of European research projects on imaging paintings; the first of them, VASARI, ended in 1993.

## How to recognise it

Files start with `08 F2 A6 B6` when the pixels have the low byte first, or `B6 A6 F2 08` when they have the high byte first.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| libvips | the format's own library; reads and writes |
| ImageMagick | reads and writes; libvips calls its support "basic" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libvips: The libvips file format](https://www.libvips.org/API/current/file-format.html)

### More links

- [VIPS](https://en.wikipedia.org/wiki/VIPS_%28software%29)

## Samples

- [dexvert samples: vips](https://sembiance.com/fileFormatSamples/image/vips/)

## Original software

- [libvips](https://github.com/libvips/libvips): the library, with the tools `vips`, `vipsheader` and `vipsedit`

## Related formats

- [Radiance HDR](../r/radiance-hdr.md): one of the two ways to pack pixels comes from there

## Technical specification

From the description by libvips.

- A header of 64 bytes, always with the low byte first, gives width, height, number of bands, kind of number, packing, colour model and resolution.
- The pixels follow, line by line from the top, with the bands mixed and no padding.
- A pixel can also be packed in 4 bytes, either as L\*a\*b\* colour or as in [Radiance HDR](../r/radiance-hdr.md).
- After the pixels can come a block of XML with other data, such as a colour profile or EXIF.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/VIPS), CC0
- [dexvert: `src/format/image/vips.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/vips.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 454
- [libvips: The libvips file format](https://www.libvips.org/API/current/file-format.html)
- [Wikipedia: VIPS](https://en.wikipedia.org/wiki/VIPS_%28software%29)
