---
id: utage-encrypted-image
name: "Utage encrypted image"
also_known_as: ["UTAGE"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["any"]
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
needs: ["date", "samples", "documentation"]
---

# Utage encrypted image

A PNG or JPEG picture hidden with a repeating key, as written by Utage, a visual novel engine for Unity.

## How to recognise it

There is no signature of its own. With the engine's default key, a PNG file starts with C0 3E 3E 32.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows files that use the default key |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageUTAGE.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Unity/Utage/ImageUTAGE.cs)

## Samples

None recorded yet.

## Original software

- [Utage (宴)](https://madnesslabo.net/utage/): the maker's site, in Japanese: a tool for visual novels in Unity

It was not opened for this page.

## Related formats

- [PNG](../p/png.md) and [JPEG](../j/jpeg.md): what is inside

## Technical specification

Each byte of the PNG or JPEG file is XORed with a key that repeats from the start of the file. Two values stay as they are: 0, and a byte equal to the key byte at its place. Nothing else is added.

The default key has 16 bytes and stands in GARbro's source. A game can set its own key, and then that key is needed.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageUTAGE.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Unity/Utage/ImageUTAGE.cs)
