---
id: hamamatsu-ndpi
name: "Hamamatsu NDPI"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["ndpi"]
mime_types: []
platforms: []
developers: ["Hamamatsu"]
first_released: "~2005"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "original software"]
---

# Hamamatsu NDPI

NDPI is the format of Hamamatsu's slide scanners, which turn a whole microscope slide into one very large picture. It is much like TIFF.

## How to recognise it

Extension `.ndpi`. It looks like a TIFF file, with the tag 65420 (OpenSlide).

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| OpenSlide | reads the whole slide |
| Bio-Formats | reads |
| Pillow, ImageMagick, image-rs | only as a TIFF file; probably only the smaller pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenSlide: Hamamatsu format](https://openslide.org/formats/hamamatsu/)

## Samples

None recorded yet.

## Original software

The scanner's own program writes the files; it was not found. Hamamatsu has a viewer for them:

- [NDP.view2](https://nanozoomer.hamamatsu.com/jp/en/why-nanozoomer/view.html): the maker's page on its viewer and the larger NDP.view2 Plus

The titles of archive.org were searched for the maker's name and for the viewer, and have neither.

## Related formats

- [TIFF](../t/tiff.md): the base
- [Hamamatsu VMS](../h/hamamatsu-vms.md): by the same makers

## Technical specification

From OpenSlide: a TIFF-like file with extra tags. Each size of the slide is one JPEG picture. The largest is bigger than JPEG allows, so its width and height are set to 0. A tag lists places where decoding can start.

## Open questions and notes

libtiff, which many programs use, cannot read the headers of these files, according to OpenSlide.

## Sources

- Date: no source
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- [OpenSlide: Hamamatsu format](https://openslide.org/formats/hamamatsu/)
