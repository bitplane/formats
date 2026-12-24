---
id: mrcz
name: "MRCZ"
also_known_as: ["Compressed MRC"]
kinds: ["scientific or geospatial"]
extensions: [".mrcz"]
mime_types: []
platforms: []
developers: []
first_released: "<=2016"
date_basis: "sourced limit: the first year of the project on GitHub"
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

# MRCZ

Stacks of pictures from electron microscopes, packed. It is the [MRC](../m/mrc-medical-research-council.md) format with its header kept and each picture of the stack packed with the library Blosc.

## How to recognise it

An MRC header with a mode of 1000 or more at offset 12. A label at offset 224 starts with `MRCZ`.

## Versions and variants

| Thousands of the mode | Packing inside Blosc |
|---|---|
| 0 | none, a plain MRC file |
| 1 | blosclz |
| 2 | lz4 |
| 3 | lz4hc |
| 4 | snappy |
| 5 | zlib |
| 6 | zstd |

The numbers 7 to 15 are for packers of the later library c-blosc2. Versions of the package before 0.6.0 wrote 2 for lz4hc too.

## What opens it

| Program | What it does |
|---|---|
| [mrcz](https://github.com/em-MRCZ/python-mrcz) | reads and writes, the authors' package |
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/mrcz.rst) | reads and writes through that package |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [specification.rst](https://github.com/em-MRCZ/python-mrcz/blob/cc48764785a1451bb985f521769a6a467a661d94/doc/specification.rst), the authors' description
- [Compressed and metadata-rich format for electron microscopy](https://doi.org/10.1016/j.jsb.2017.11.012), the article on the format (not opened)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The header of 1024 bytes is that of MRC, version 2014, little-endian. Only the mode is different (4 bytes at offset 12; the authors' text says 16, their program uses 12). It is the MRC mode plus 1000 times the number of the packer. So 2006 is a file of 16-bit numbers without a sign (mode 6), packed with lz4.

The extended header may hold JSON text with free notes. Then its type, in the MRC field for this, is `json`.

After the extended header each picture of the stack is one Blosc block, up to 2^31 bytes. Such a block has its own small header with the packed and the unpacked size, so the reader walks from one picture to the next. The first byte is 2 for c-blosc and 5 for c-blosc2. Before packing the bits of the numbers are reordered (bitshuffle).

## Open questions and notes

None recorded yet.

## Sources

- Layout: [ioMRC.py](https://github.com/em-MRCZ/python-mrcz/blob/cc48764785a1451bb985f521769a6a467a661d94/mrcz/ioMRC.py), the package's reader and writer
- Changes: [RELEASE_NOTES.rst](https://github.com/em-MRCZ/python-mrcz/blob/cc48764785a1451bb985f521769a6a467a661d94/RELEASE_NOTES.rst)
- [specification.rst](https://github.com/em-MRCZ/python-mrcz/blob/cc48764785a1451bb985f521769a6a467a661d94/doc/specification.rst)
- [Compressed and metadata-rich format for electron microscopy](https://doi.org/10.1016/j.jsb.2017.11.012)
