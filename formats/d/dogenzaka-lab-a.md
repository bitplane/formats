---
id: dogenzaka-lab-a
name: "Dogenzaka Lab A picture"
also_known_as: ["RSA"]
kinds: ["raster"]
extensions: ["a"]
mime_types: []
platforms: ["Windows"]
developers: ["Dogenzaka Lab"]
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
needs: ["date", "samples", "documentation"]
---

# Dogenzaka Lab A picture

A [PNG](../p/png.md) file that is encrypted as a whole, from visual novels of the Japanese maker Dogenzaka Lab.

## How to recognise it

Starts with 1A F6 F7 C4 (hex). These are the first four bytes of a PNG file after encryption, so they are the same in all files that use this key.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | decrypts the file and saves the PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageRSA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Dogenzaka/ImageRSA.cs)
- [arc_unpacker, `a_file_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/dogenzaka/a_file_decoder.cc)

## Samples

None recorded yet.

## Original software

- [Pub Encounter at Steam](https://store.steampowered.com/app/447190/Pub_Encounter/), Dogenzaka Lab, 2016, for Windows, for sale. Whether its files are of this kind was not checked

## Related formats

- [PNG](../p/png.md): what is inside
- [ANIM GAX picture](../a/anim-gax.md): another encrypted PNG

## Technical specification

The whole file is encrypted with RC4. The key is the first 16 bytes of the SHA-1 sum of a fixed text. The text is the same in both sources, which have it. There is no header: what comes out is a PNG file.

## Open questions and notes

- GARbro names the format `RSA`, but no RSA encryption is used.

## Sources

- Date: no source
- [GARbro, `ImageRSA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Dogenzaka/ImageRSA.cs)
- [arc_unpacker, `a_file_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/dogenzaka/a_file_decoder.cc)
