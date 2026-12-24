---
id: labeye-im
name: "LabEye IM (IFUNC)"
also_known_as: ["IFUNC Image Memory", "IM"]
kinds: ["scientific or geospatial"]
extensions: ["im"]
mime_types: []
platforms: []
developers: []
first_released: "~1989"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["labEye"]
opened_by: "library"
status: researched
needs: ["date", "versions"]
---

# LabEye IM (IFUNC)

A picture file with a readable text header, used by LabEye and other programs built on the IFUNC image processing library. Pillow, the Python picture library, has had a reader for it since 1995.

## How to recognise it

A text header, with lines such as `Image type: RGB image` and `Image size (x*y): 512*512`. Pillow looks for a line end in the first 100 bytes and at least one known field name.

Names other tools give it: `LabEye Image bitmap`, `IFUNC Image Memory`.

## Versions and variants

No published versions were found. Pillow's source groups the pixel types into "old p3cfunc", "ifunc93/p3cfunc" and "ifunc95", plus extensions such as `CMYK` and `RGBA`.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes most uncompressed kinds. Marked as deprecated in Pillow 13, to go in version 15 |
| abydosconvert | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Pillow: IM](https://pillow.readthedocs.io/en/stable/handbook/image-file-formats.html#im)
- [Pillow's reader](https://github.com/python-pillow/Pillow/blob/bae84201e5887786e93671b28bba807e5362787a/src/PIL/ImImagePlugin.py), the only description of the layout that was found

## Samples

- [dexvert samples: labEye](https://sembiance.com/fileFormatSamples/image/labEye/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From Pillow. The header is lines of `Name: value`:

- `Image type`: such as `0 1 image`, `Greyscale image`, `RGB image`, `L 16 image`, `L 32F image`
- `Image size (x*y)`
- `File size (no of images)`: a file can hold several pictures
- `Lut`: a colour table follows
- `Name`, `Date`, `Comment`, `Scale (x,y)`, `Digitalization equipment`

The byte `1A` ends the header. With a `Lut` line, 768 bytes follow: all reds, all greens, all blues. Then come the uncompressed pixels, the lowest row first. In `RGB image` files each row has all its red values, then the green, then the blue ones. In the old `RGB3 image` files the whole green picture comes first, then red, then blue. Pillow fills the header up to 512 bytes when it writes one.

## Open questions and notes

- Who made LabEye and IFUNC, and when, was not found.

## Sources

- Date: no source
- [dexvert: `src/format/image/labEye.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/labEye.js)
- [Pillow: `ImImagePlugin.py`](https://github.com/python-pillow/Pillow/blob/bae84201e5887786e93671b28bba807e5362787a/src/PIL/ImImagePlugin.py)
