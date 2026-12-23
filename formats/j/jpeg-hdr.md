---
id: jpeg-hdr
name: "JPEG-HDR"
also_known_as: []
kinds: ["raster"]
extensions: ["jpg", "jpeg"]
mime_types: []
platforms: []
developers: []
first_released: "2005"
date_basis: "sourced"
registry_ids:
  just_solve: "JPEG-HDR"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# JPEG-HDR

JPEG-HDR is an extension of [JPEG](../j/jpeg.md), which supports images with high dynamic range. It was developed by a group that includes Radiance developer Greg Ward (see [Radiance HDR](../r/radiance-hdr.md)), and is now apparently owned by Dolby Laboratories.

It is backward-compatible with standard JPEG viewers. The HDR data is stored in APP11 (source: Because it [goes to eleven](http://www.youtube.com/watch?v=4xgx4k83zzc)) segments, and can be used to convert the image to one with high dynamic range.

See also [JPEG XT](../j/jpeg-xt.md), the presumed successor format.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow | only as a JPEG file; extra data may be ignored |
| ImageMagick | only as a JPEG file; extra data may be ignored |
| image-rs | only as a JPEG file; extra data may be ignored |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [JPEG-HDR: A Backwards-Compatible, High Dynamic Range Extension to JPEG](http://anyhere.com/gward/papers/cic05.pdf)
- [Wikipedia article](https://en.wikipedia.org/wiki/JPEG-HDR)
- [Dolby: JPEG-HDR](http://www.dolby.com/us/en/technologies/JPEG-HDR.html)

## Samples

- [HDRI_Sample_Scene_Window_(JPEG-HDR).jpg](http://commons.wikimedia.org/wiki/File:HDRI_Sample_Scene_Window_%28JPEG-HDR%29.jpg)
- Some of the files at [Wikimedia Commons: Category:Examples of Tone-mapped HDR imaging](http://commons.wikimedia.org/wiki/Category:Examples_of_Tone-mapped_HDR_imaging)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- only the ordinary low-range picture
- the extra range is ignored

## Sources

- Date: <https://en.wikipedia.org/wiki/JPEG_XT>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JPEG-HDR), CC0
- ::
