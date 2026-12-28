---
id: interheart-hmp
name: "Interheart HMP hover map"
also_known_as: ["HMP"]
kinds: ["raster"]
extensions: ["hmp"]
mime_types: []
platforms: ["Windows"]
developers: ["Interheart", "Candy Soft"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Interheart HMP hover map

A plain map with one byte per pixel from games of the Japanese makers Interheart and Candy Soft. It isn't there to be seen: GARbro calls it a hover map, so it tells what the mouse is over.

## How to recognise it

There is no signature; GARbro goes by the ending.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the map in colours of its own |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageHMP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Interheart/ImageHMP.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

Not found on archive.org, which was searched for the games by Interheart and Candy Soft that GARbro names. The web archive has old trial versions from Candy Soft's site, but it isn't known whether they have this format.

## Related formats

- [Candy Soft EPF picture](../c/candy-soft-epf.md), [Interheart KG picture](../i/interheart-kg.md): the pictures of the makers

## Technical specification

The width and the height come first, four bytes each, low byte first. Then follows one byte for each pixel, row by row, top row first, without filling. There is no palette. What the values mean isn't known.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageHMP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Interheart/ImageHMP.cs)
