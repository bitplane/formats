---
id: arivis-sis
name: "arivis SIS image"
also_known_as: ["Single Image Stack"]
kinds: ["scientific or geospatial", "raster"]
extensions: ["sis"]
mime_types: []
platforms: []
developers: ["arivis"]
first_released: "<=2019"
date_basis: "sourced limit: the Vision4D guide of May 2019"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "platform", "MIME type"]
---

# arivis SIS image

The own format of arivis Vision4D, a program for very large microscope pictures. A file can hold several images, each with depth, time and channels. Vision4D turns files of other programs into SIS before it works on them. The picture is stored in tiles, so a small view can be shown without reading everything.

## How to recognise it

The first line is the text `#Single Image Stack`. The second begins with `Header = ` and gives the length of the header. The extension is `.sis`.

## Versions and variants

The index of the tiles comes in two forms, one seen in version 3.4 and one in versions 3.7 and 3.8.

## What opens it

| Program | What it does |
|---|---|
| arivis Vision4D | the original program |
| [sis2zarr](https://github.com/camlloyd/sis2zarr/blob/cc546f317a1f5b82732d19bc1cfac9905d6e2d2f/README.md) | open converter (Rust) from SIS to OME-Zarr; not made by the makers of Vision4D |

## Documentation

- [arivis Vision4D Basics Guide, version 3.0](https://imb.uq.edu.au/files/31630/arivis%20Vision4D_Basics%20Guide_ver%203_0_May_2019-1.pdf), May 2019: what SIS is for, and how other files are converted
- [sis2zarr, `reader.rs`](https://github.com/camlloyd/sis2zarr/blob/cc546f317a1f5b82732d19bc1cfac9905d6e2d2f/src/reader.rs): the header and the order of the pixels
- [sis2zarr, `tile_index.rs`](https://github.com/camlloyd/sis2zarr/blob/cc546f317a1f5b82732d19bc1cfac9905d6e2d2f/src/tile_index.rs): the index of the tiles

## Samples

None recorded yet.

## Original software

- [Page of arivis Pro](https://www.zeiss.com/microscopy/en/products/software/arivis-pro.html), ZEISS: the present program of arivis, with a trial for 30 days on request. The page also leads to the maker's SIS Converter, a program that turns other pictures into SIS files

Neither program was opened for this page.

## Related formats

None known.

## Technical specification

From the source of sis2zarr. Numbers have the low byte first.

1. The line `#Single Image Stack`.
2. The line `Header = ` with the length of the header in bytes.
3. The header, from `{` to `}`. It holds XML, from `<Header` to `</Header>`. Each image has a `<Scope>` element with its size, tiles, channels and pixel size.
4. The index: 16 bytes `FF`, a few numbers, and an entry for each piece of data with its place, its length and whether it is packed with gzip.

Pixels have 8 or 16 bits, or are 32-bit floating-point numbers.

The picture is stored in several sizes, without storing any pixel twice. Each tile holds its odd rows, then the odd columns of its even rows. The pixels that are left, in even rows and even columns, make up the next smaller picture.

## Open questions and notes

- The sources don't say on which systems Vision4D runs.

## Sources

- [arivis Vision4D Basics Guide, version 3.0](https://imb.uq.edu.au/files/31630/arivis%20Vision4D_Basics%20Guide_ver%203_0_May_2019-1.pdf)
- [sis2zarr, `reader.rs`](https://github.com/camlloyd/sis2zarr/blob/cc546f317a1f5b82732d19bc1cfac9905d6e2d2f/src/reader.rs)
- [sis2zarr, `tile_index.rs`](https://github.com/camlloyd/sis2zarr/blob/cc546f317a1f5b82732d19bc1cfac9905d6e2d2f/src/tile_index.rs)
