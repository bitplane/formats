---
id: xisf
name: "XISF (Extensible Image Serialization Format)"
also_known_as: ["Extensible Image Serialization Format", "PixInsight image"]
kinds: ["scientific or geospatial", "raster"]
extensions: ["xisf"]
mime_types: []
platforms: []
developers: ["PixInsight"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "versions"]
---

# XISF (Extensible Image Serialization Format)

The own format of PixInsight, a program for pictures of the night sky. One file can hold several pictures, with all that is known about how they were taken, in a text header.

## How to recognise it

The first eight bytes are `XISF0100`. The header that follows is XML.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| 1.0 | the only version the reader knows | xisf |

## What opens it

| Program | What it does |
|---|---|
| xisf (Python) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [xisf.py](https://github.com/sergio-dr/xisf/blob/c7784433d3d1043a2e13479e63a61a24c5722f3b/src/xisf.py): a reader and writer in Python that names the sections of the maker's text it follows. A few of its commits are marked as written with an AI tool (4 of 78).
- [XISF version 1.0 specification](https://pixinsight.com/doc/docs/XISF-1.0-spec/XISF-1.0-spec.html): the maker's own text (not checked: the site refuses automated readers).

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Flexible Image Transport System](../f/flexible-image-transport-system.md), whose keywords can be kept in an XISF header.

## Technical specification

**Start of the file**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 8 | `XISF0100` |
| 8 | 4 | Length of the header, low byte first |
| 12 | 4 | Reserved |
| 16 | … | Header, XML in UTF-8; some files have zero bytes at its end |

The blocks with the pixels follow.

**Picture.** Each `Image` element of the XML describes one.

| Attribute | Meaning |
| --- | --- |
| `geometry` | Size of each dimension, then the number of channels, with colons: `width:height:channels` |
| `sampleFormat` | `UInt8`, `UInt16`, `UInt32`, `Float32` or `Float64`; the reader takes no others |
| `bounds` | `lower:upper`, the range of the values. For float types the writer puts `0:1` if nothing else is given |
| `colorSpace` | `Gray`, `RGB` or `CIELab` |
| `pixelStorage` | `Planar`, one channel after the other (the default), or `Normal`, the values of a pixel together |
| `byteOrder` | `little` (the default) or `big` |
| `location` | Where the block is, see below |
| `compression`, `subblocks` | How it is packed |
| `checksum` | A method and its value: SHA-1, SHA-256, SHA-512, SHA3-256 or SHA3-512, taken over the packed bytes |
| `imageType`, `orientation`, `offset`, `id`, `uuid` | The kind of picture (such as dark frame or flat field), how to turn it, a number added to all values, and names |

`FITSKeyword` and `Property` elements inside it hold further data.

**Place of the block**

| `location` | Meaning |
| --- | --- |
| `attachment:position:size` | In the file, counted in bytes from its start |
| `inline:base64` or `inline:hex` | As text inside the element |
| `embedded` | As text in a `Data` element inside it |

**Packing.** `compression` is `method:size`, with the size before packing. The methods are `zlib`, `lz4`, `lz4hc` and `zstd`. With `+sh` after the method, `method+sh:size:item`, the bytes were sorted first: the first byte of every value, then the second byte of every value, and so on; `item` is the number of bytes in a value. `subblocks` lists the parts of a block that was packed in pieces, as `packed,unpacked` pairs with colons between them. If both numbers are equal, the piece isn't packed.

## Open questions and notes

- This description follows the Python reader, not the maker's text.

## Sources

- Date: no source
- [xisf.py](https://github.com/sergio-dr/xisf/blob/c7784433d3d1043a2e13479e63a61a24c5722f3b/src/xisf.py)
- [XISF version 1.0 specification](https://pixinsight.com/doc/docs/XISF-1.0-spec/XISF-1.0-spec.html)
