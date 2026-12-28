---
id: bell-da-cp
name: "BELL-DA packed bitmap"
also_known_as: ["CP"]
kinds: ["raster"]
extensions: ["bmp"]
mime_types: []
platforms: ["Windows"]
developers: ["BELL-DA"]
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

# BELL-DA packed bitmap

A Windows bitmap packed with LZSS, from games by BELL-DA. The files keep the ending `.bmp`.

## How to recognise it

Starts with `CP`. The two highest bits of the third byte are set, and `BM` follows it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/BellDa/ImageCP.cs)

## Samples

None recorded yet.

## Original software

- [Karin: Tsukiiro no Yubiwa](https://archive.org/details/BELLDA), BELL-DA, 24 October 1997, a visual novel for adults. Whether it has pictures of this kind was not checked

It was not opened for this page.

## Related formats

- [BMP](../b/bmp.md): what is inside

## Technical specification

After the two letters `CP` the packed data begin. A flag byte, read from the highest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes with the high byte first: 12 bits of place in the window, then 4 bits with the length less 2. The window has 4,096 bytes, starts out full of zeroes, and writing starts at place 1. The result is a whole BMP file.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageCP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/BellDa/ImageCP.cs)
