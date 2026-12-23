---
id: trestle-slide
name: "Trestle slide"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["tif"]
mime_types: []
platforms: []
developers: ["Trestle"]
first_released: "~2003"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# Trestle slide

A picture of a whole microscope slide from the scanners of the American company Trestle. It is a [TIFF](../t/tiff.md) file with some extra files next to it.

## How to recognise it

A TIFF file with tiles. The "Software" tag starts with `MedScan`, and the "Copyright" tag holds `Trestle Corp.`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Pillow | only as a TIFF file; extra data may be ignored |
| ImageMagick | only as a TIFF file; extra data may be ignored |
| image-rs | only as a TIFF file; extra data may be ignored |
| Bio-Formats | reads; no writing |
| OpenSlide | reads; ignores the files with the exact overlaps |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenSlide: Trestle format](https://openslide.org/formats/trestle/)
- [Bio-Formats: Trestle](https://bio-formats.readthedocs.io/en/stable/formats/trestle.html)

## Samples

- [OpenSlide test data: Trestle](https://web.archive.org/web/20220609011312/https://openslide.cs.cmu.edu/download/openslide-testdata/Trestle/) (archived copy)

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md)

## Technical specification

The first picture has full size, and smaller copies follow. The tiles are packed with [JPEG](../j/jpeg.md) and overlap a little. The usual overlap for each size is in the description text. The exact overlap of each tile is in extra files whose names end in `.tif-1b` and so on.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- <https://openslide.org/formats/trestle/>
- [Bio-Formats: `TrestleReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/TrestleReader.java)
- <https://www.captodayonline.com/Archives/feature_stories/0905Slides.html>
