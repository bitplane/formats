---
id: aperio-svs
name: "Aperio SVS"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["svs"]
mime_types: []
platforms: []
developers: []
first_released: "~2003"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Aperio SVS"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: draft
needs: ["date", "versions", "specification"]
---

# Aperio SVS

Aperio SVS (or Aperio SVS TIFF, or SVS) is a graphics format associated with Aperio microsocope scanners, and other products. It is a subformat and extension of [TIFF](../t/tiff.md).

## How to recognise it

There isn't necessarily any reliable way to distinguish SVS files from other TIFF files. For SVS, the "ImageDescription" TIFF tag probably contains the string "Aperio", and may have extra metadata stuffed into it. If the compression type is 33003 or 33005, it's probably SVS.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow | only as a TIFF file; extra data may be ignored |
| ImageMagick | only as a TIFF file; extra data may be ignored |
| image-rs | only as a TIFF file; extra data may be ignored |
| Bio-Formats | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Bio-Formats](http://www.openmicroscopy.org/site/products/bio-formats)
- [AxioVision](http://www.zeiss.com/microscopy/en_us/downloads/axiovision.html)

## Documentation

### More links

- [SVS image files](http://paulbourke.net/dataformats/svs/)
- [OpenSlide: Aperio format](http://openslide.org/formats/aperio/)
- [Aperio Image File Types](http://aperio.typepad.com/files/aperioimagefiletypes.pdf)

## Samples

- <http://openslide.cs.cmu.edu/download/openslide-testdata/Aperio/>

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- slides with JPEG tiles only
- the JPEG 2000 tile codes (33003, 33005) are in neither compression table

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Aperio_SVS), CC0
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- [pillow: `src/PIL/TiffImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/293218ad059d994baf1777d882911bed6a49704a/src/PIL/TiffImagePlugin.py)
