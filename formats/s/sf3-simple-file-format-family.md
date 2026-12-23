---
id: sf3-simple-file-format-family
name: "SF3 (Simple File Format Family)"
also_known_as: []
kinds: ["raster"]
extensions: ["sf3"]
mime_types: []
platforms: []
developers: ["Shirakumo"]
first_released: "~2019"
date_basis: "estimate, with a sourced limit of <=2019"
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

# SF3 (Simple File Format Family)

A family of simple file formats by the Shirakumo collective. One member holds a picture. The others hold sound, 3D models, tables, text, drawings and more.

## How to recognise it

Files start with `81 53 46 33 00 E0 D0 0D 0A 0A`. The next byte is the kind of file: 3 means a picture, 9 a drawing.

## Versions and variants

The specification lists nine kinds: archive, audio, image, log, model, physics model, table, text and vector graphic.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes the picture kind |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Specification](https://codeberg.org/shirakumo/sf3/raw/branch/master/specification.mess) (source text), and [as a web page](https://shirakumo.github.io/sf3/)
- [Source repository](https://codeberg.org/shirakumo/sf3), which moved there from GitHub in August 2025

## Samples

- [Sample files in the repository](https://codeberg.org/shirakumo/sf3/src/branch/master/samples)

## Original software

The project lists its own libraries: [libsf3](https://shirakumo.org/docs/libsf3) (C) and [cl-sf3](https://shirakumo.org/docs/cl-sf3) (Common Lisp).

## Related formats

None known.

## Technical specification

Low byte first. After the 10-byte signature come the kind, a CRC32 checksum and a zero byte. The picture header at 16 has the width, height and depth, 32 bits each, then a byte for the channels and a byte for the number type. Channels can be grey, RGB or CMYK, in several orders, with or without alpha. The numbers can be whole or floating point. The pixels follow with no packing.

## Open questions and notes

- No date was found. The licence file in the repository was last changed in July 2023.

## Sources

- Date: <https://github.com/Shirakumo/sf3>
- <https://codeberg.org/shirakumo/sf3>
- [ImageMagick: `coders/sf3.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/sf3.c)
