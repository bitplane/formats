---
id: lz4fh-hi-res
name: "Apple II hi-res picture packed with LZ4FH"
also_known_as: ["LZ4FH", "fhpack"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Apple II"]
developers: ["Andy McFadden"]
first_released: "2015"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Apple II hi-res picture packed with LZ4FH

A packed form of the hi-res screen of the Apple II, made by Andy McFadden to load slide shows and game pictures fast. The method is a variant of LZ4 that a 6502 processor unpacks quickly.

## How to recognise it

The first byte is `66`. The file type on the Apple is `FOT` (08 hex) with the extra type 8066 hex.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [fhpack](https://github.com/fadden/fhpack) | packs and unpacks |
| [CiderPress II](https://github.com/fadden/CiderPress2) | shows and exports the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [fhpack: fhpack.cpp](https://github.com/fadden/fhpack/blob/18988e93ea7da79f837453e361b84395c4bd06a1/fhpack.cpp): the format is described in the comments of the program
- [CiderPress II: HiRes_LZ4FH.cs](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/HiRes_LZ4FH.cs): a second reader
- [CiderPress II: Hi-Res notes](https://ciderpress2.com/formatdoc/HiRes-notes.html): this and other forms of the same screen

## Samples

None recorded yet.

## Original software

- [fhpack on GitHub](https://github.com/fadden/fhpack), with unpackers for the 6502 processor

## Related formats

- [Apple II lo-res / hi-res screen dump](../a/apple-ii-lo-res-hi-res-screen-dump.md): the screen after unpacking

## Technical specification

After the byte `66` the data is a chain of steps. Each step:

1. A byte. The high half is the number of plain bytes, the low half the length of the copy less 4.
2. If the high half is 15, another byte, which is added to it.
3. The plain bytes, if there are any.
4. If the low half is 15, another byte. 0 to 236 is added to the 15. 253 means that there is no copy in this step, and 254 is the end of the data.
5. The place to copy from, two bytes with the low one first.

The place is counted from the start of the unpacked picture, not back from the current place as in LZ4. A copy may run into the bytes it is just writing.

The result has 8,192 bytes, or 8,184 when the last unused bytes of the screen were left out. Of every 128 bytes of the screen only 120 are visible. The packer may change the 8 others to make the file smaller, unless told to keep them.

## Open questions and notes

None recorded yet.

## Sources

- Date: https://github.com/fadden/fhpack/blob/18988e93ea7da79f837453e361b84395c4bd06a1/fhpack.cpp
- [fhpack: fhpack.cpp](https://github.com/fadden/fhpack/blob/18988e93ea7da79f837453e361b84395c4bd06a1/fhpack.cpp)
- [CiderPress II: HiRes_LZ4FH.cs](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/HiRes_LZ4FH.cs)
- [CiderPress II: Hi-Res notes](https://ciderpress2.com/formatdoc/HiRes-notes.html)
