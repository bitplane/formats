---
id: leica-scn
name: "Leica SCN"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["scn"]
mime_types: []
platforms: []
developers: ["Leica Microsystems"]
first_released: "2010"
date_basis: "sourced; the dates in the file's own XML names"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["versions"]
---

# Leica SCN

A scanned microscope slide from Leica. It is a very large TIFF file with the picture stored at several sizes.

## How to recognise it

A [BigTIFF](../b/bigtiff.md) file. The description of the first picture is XML that names `http://www.leica-microsystems.com/scn/2010/03/10` or `.../2010/10/01`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 2010/03/10 | 10 March 2010 | First known | [OpenSlide](https://openslide.org/formats/leica/) |
| 2010/10/01 | 1 October 2010 | Not found | [OpenSlide](https://openslide.org/formats/leica/) |

Bio-Formats names its supported version as 2012-03-10.

## What opens it

| Program | What it does |
|---|---|
| [OpenSlide](https://openslide.org/formats/leica/) | reads brightfield slides; refuses fluorescence slides |
| [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/leica-scn.html) | reads the pictures |
| Pillow, ImageMagick, image-rs | only as a TIFF file; the description may be ignored |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenSlide: Leica format](https://openslide.org/formats/leica/)
- [Bio-Formats page](https://bio-formats.readthedocs.io/en/stable/formats/leica-scn.html)

## Samples

- Bio-Formats says there are public sample pictures, linked from its [format page](https://bio-formats.readthedocs.io/en/stable/formats/leica-scn.html).

## Original software

None recorded yet.

## Related formats

- [BigTIFF](../b/bigtiff.md): the file structure
- [Leica LIF](../l/leica-lif.md): Leica's file for other microscopes

## Technical specification

The XML describes a collection of pictures. One is a small overview of the whole slide; the others are the scanned areas, with their size and position in nanometres. Each picture is stored at several sizes, usually four times smaller each step. Each size, and each fluorescence channel, is a separate TIFF directory.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- <https://openslide.org/formats/leica/>
- <https://bio-formats.readthedocs.io/en/stable/formats/leica-scn.html>
