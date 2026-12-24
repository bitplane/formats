---
id: stereo-png-pns
name: "Stereo PNG (PNS)"
also_known_as: ["PNS", "PNG Stereo"]
kinds: ["raster"]
extensions: ["pns"]
mime_types: ["image/png"]
platforms: []
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Stereo PNG (PNS)

A pair of pictures for the left and right eye, side by side in one PNG file. Any PNG reader shows it as one wide picture. The ending `.pns` tells viewers of stereo pictures what it is, in the way `.jps` does for JPEG, and a small chunk inside can say which half belongs to which eye.

## How to recognise it

An ordinary PNG file. If a chunk `sTER` is there, it comes before the first `IDAT` chunk and has one byte of data.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| `sTER` mode 0 | the right-eye picture is on the left, for viewing with crossed eyes; `.pns` files use this order | [PNG extensions](http://www.libpng.org/pub/png/spec/register/pngext-1.4.0-pdg.html), [stereo-create](https://github.com/Sparky-OS/stereo-create/blob/6c0ca1b7593ea8984d420e7de4a8c1b0c0f86509/README.md) |
| `sTER` mode 1 | the left-eye picture is on the left | [PNG extensions](http://www.libpng.org/pub/png/spec/register/pngext-1.4.0-pdg.html) |

## What opens it

| Program | What it does |
|---|---|
| Any PNG reader | shows both pictures next to each other |
| stereo-create | makes `.pns` and `.jps` files from two pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Extensions to the PNG specification 1.4.0](http://www.libpng.org/pub/png/spec/register/pngext-1.4.0-pdg.html): section 3.6 defines the `sTER` chunk.
- [stereo-create](https://github.com/Sparky-OS/stereo-create/blob/6c0ca1b7593ea8984d420e7de4a8c1b0c0f86509/README.md): what the ending `.pns` stands for.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PNG](../p/png.md)
- [JPS](../j/jps.md), the same idea with JPEG.

## Technical specification

The PNG picture holds two pictures of the same size, w pixels wide. The right one starts at a column that divides by 8, so there may be a gap of 0 to 7 columns between them.

- Gap when writing: 7 − ((w − 1) mod 8). The whole width is W = 2w + gap.
- Gap when reading: 15 − ((W − 1) mod 16). If this is more than 7 the file is wrong. Otherwise w = (W − gap) ÷ 2.

The pixels in the gap can have any value, but in a palette picture they must be valid palette numbers.

The chunk `sTER` holds one byte, the mode in the table above. It may occur once and stands before the first `IDAT` chunk.

## Open questions and notes

- The sources don't say that a `.pns` file must have the `sTER` chunk. Without it, the order of the two halves is known from the ending only.

## Sources

- Date: no source
- [Extensions to the PNG specification 1.4.0](http://www.libpng.org/pub/png/spec/register/pngext-1.4.0-pdg.html)
- [stereo-create](https://github.com/Sparky-OS/stereo-create/blob/6c0ca1b7593ea8984d420e7de4a8c1b0c0f86509/README.md)
