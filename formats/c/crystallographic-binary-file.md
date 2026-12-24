---
id: crystallographic-binary-file
name: "Crystallographic Binary File (CBF) and imgCIF"
also_known_as: ["CBF", "imgCIF", "miniCBF", "image-supporting Crystallographic Information File", "CIF"]
kinds: ["scientific or geospatial"]
extensions: [".cbf", ".cif"]
mime_types: ["chemical/x-cif"]
platforms: []
developers: ["International Union of Crystallography", "Andy Hammersley", "Paul Ellis", "Herbert Bernstein"]
first_released: "<=1998"
date_basis: "sourced limit: the version history of CBFlib, whose first release was in April 1998"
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

# Crystallographic Binary File (CBF) and imgCIF

Pictures from X-ray detectors inside a Crystallographic Information File (CIF), the text format for data about crystals. In a CBF the pixels are raw bytes between the lines of text; in an imgCIF they are written as text too. A plain CIF, first published in 1991, describes a crystal and holds no picture.

## How to recognise it

A CBF starts with `###CBF: VERSION`. The line `--CIF-BINARY-FORMAT-SECTION--` stands before each picture, and the bytes `0C 1A 04 D5` right before the pixels.

## Versions and variants

- **CBF:** raw pixels, usually compressed.
- **imgCIF:** the same with the pixels in base64, quoted-printable, or as octal, decimal or hexadecimal numbers.
- **miniCBF:** written by the detectors of Dectris. It has few of the CIF tags for the experiment; the settings stand in lines that start with `#`.

## What opens it

| Program | What it does |
|---|---|
| [CBFlib](https://github.com/dials/cbflib/blob/813b9e2556db0670c56942f23574443bfc6fdcd2/README.md) | reads and writes all kinds |
| [FabIO](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/cbfimage.py) | reads and writes pictures with byte offset packing |
| [dxtbx](https://github.com/cctbx/dxtbx/blob/4dcb1ba02900eabf953de85e5c41b044e544d29e/src/dxtbx/format/FormatCBF.py) | reads files of many detectors |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CBF/imgCIF definition](https://github.com/dials/cbflib/blob/813b9e2556db0670c56942f23574443bfc6fdcd2/doc/cbf_definition_rev.txt), the draft by Herbert Bernstein after the one by Andy Hammersley
- [CBFlib manual](https://github.com/dials/cbflib/blob/813b9e2556db0670c56942f23574443bfc6fdcd2/doc/CBFlib.txt), with the packings in section 3.3
- [imgCIF dictionary](https://github.com/dials/cbflib/blob/813b9e2556db0670c56942f23574443bfc6fdcd2/doc/cif_img_1.8.9.dic), the list of tags
- [Crystallographic Information File](https://en.wikipedia.org/wiki/Crystallographic_Information_File), an overview of CIF in Wikipedia

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the definition, the manual of CBFlib and FabIO's reader. Where the draft and the manual differ, this follows the manual.

**Text part.** Lines of tags and values as in any CIF. `data_name` starts a block, a tag starts with an underscore, and `loop_` starts a table: first its tags, then the values row by row. The picture is the value of the tag `_array_data.data`, a text between two lines that begin with a semicolon.

**Header of a picture.** After the first semicolon come the line `--CIF-BINARY-FORMAT-SECTION--` and lines as in an e-mail:

| Line | Meaning |
|---|---|
| `Content-Type` | `application/octet-stream`, and with `conversions=` the packing |
| `Content-Transfer-Encoding` | `BINARY` in a CBF, the kind of text coding in an imgCIF |
| `X-Binary-Size` | bytes of the packed picture |
| `X-Binary-Element-Type` | for example `"signed 32-bit integer"` |
| `X-Binary-Element-Byte-Order` | `LITTLE_ENDIAN` |
| `X-Binary-Number-of-Elements` | number of pixels |
| `X-Binary-Size-Fastest-Dimension` | width |
| `X-Binary-Size-Second-Dimension` | height |
| `X-Binary-Size-Padding` | unused bytes after the picture |
| `Content-MD5` | checksum |

An empty line, the bytes `0C 1A 04 D5` and the pixels follow. The line `--CIF-BINARY-FORMAT-SECTION----` closes the picture.

**Byte offset packing** (`x-CBF_BYTE_OFFSET`). Each pixel is stored as the difference from the one before; the first counts from 0, and a row goes on from the end of the row before it.

1. A signed byte holds the difference, unless it is -128.
2. After -128, a signed 16-bit number holds it, unless that is -32768.
3. After -32768, a signed 32-bit number holds it, unless that is -2147483648.
4. After that, a signed 64-bit number holds it.

All are little-endian.

**Other packings.** `x-CBF_PACKED` and `x-CBF_PACKED_V2` are the bit packing that [mar345 image](../m/mar345.md) uses, with a header of 32 bytes. CBFlib treats the edges of the picture in another way than the original code. `x-CBF_CANONICAL` codes the differences with Huffman codes.

## Open questions and notes

- The draft of the definition puts more numbers between the bytes `1A 04 D5` and the pixels. Since version 0.6 of 1999, CBFlib leaves them out when the lines above are there.

## Sources

- [CBF/imgCIF definition](https://github.com/dials/cbflib/blob/813b9e2556db0670c56942f23574443bfc6fdcd2/doc/cbf_definition_rev.txt)
- [CBFlib manual](https://github.com/dials/cbflib/blob/813b9e2556db0670c56942f23574443bfc6fdcd2/doc/CBFlib.txt)
- [imgCIF dictionary](https://github.com/dials/cbflib/blob/813b9e2556db0670c56942f23574443bfc6fdcd2/doc/cif_img_1.8.9.dic)
- [Crystallographic Information File](https://en.wikipedia.org/wiki/Crystallographic_Information_File)
