---
id: aperio-svs
name: "Aperio SVS"
also_known_as: ["SVS"]
kinds: ["scientific or geospatial"]
extensions: ["svs"]
mime_types: []
platforms: []
developers: ["Aperio"]
first_released: "~2003"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Aperio SVS"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "versions"]
---

# Aperio SVS

Aperio SVS (or Aperio SVS TIFF, or SVS) is a graphics format associated with Aperio microsocope scanners, and other products. It is a subformat and extension of [TIFF](../t/tiff.md).

## How to recognise it

A TIFF file whose first picture is tiled and whose `ImageDescription` tag starts with `Aperio`. This is OpenSlide's test. Compression numbers 33003 and 33005 also point to SVS.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| OpenSlide (C, LGPL) | reads the whole slide at every size, with JPEG or JPEG 2000 tiles, and the label and overview pictures |
| Bio-Formats (Java) | reads the pictures |
| libvips | said by Paul Bourke to handle the JPEG 2000 kind |
| Pillow, ImageMagick, image-rs | only as a TIFF file; JPEG 2000 tiles are not in their lists of compressions |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenSlide: Aperio format](https://openslide.org/formats/aperio/), the best public description
- [Paul Bourke: SVS image files](https://paulbourke.net/dataformats/svs/)

### More links

- [Aperio Image File Types](http://aperio.typepad.com/files/aperioimagefiletypes.pdf) (the site refuses automated readers; not checked)

## Samples

- <http://openslide.cs.cmu.edu/download/openslide-testdata/Aperio/> (the site did not answer in December 2026)

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md): the format it is built on

## Technical specification

From OpenSlide's documentation. The file is a TIFF with several pictures:

1. the slide at full size, in tiles, usually 240 × 240 pixels
2. a small overall picture of about 1024 × 768, stored in strips
3. the slide again at smaller sizes, in tiles
4. perhaps a photograph of the label (`NewSubfileType` 1) and one of the whole glass (`NewSubfileType` 9), in strips

The description tag of the first picture holds settings of the scan as `name = value`, separated by vertical lines. Compression 33003 is JPEG 2000 in YCbCr colours and 33005 in RGB, which the other TIFF tags may not say correctly.

## Open questions and notes

- slides with JPEG tiles only
- the JPEG 2000 tile codes (33003, 33005) are in neither compression table

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Aperio_SVS), CC0
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- [pillow: `src/PIL/TiffImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/TiffImagePlugin.py)
- [OpenSlide: Aperio format](https://openslide.org/formats/aperio/)
- [Paul Bourke: SVS image files](https://paulbourke.net/dataformats/svs/), August 2014
