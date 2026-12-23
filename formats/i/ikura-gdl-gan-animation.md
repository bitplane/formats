---
id: ikura-gdl-gan-animation
name: "Ikura GDL GAN animation"
also_known_as: []
kinds: ["raster"]
extensions: ["gan"]
mime_types: []
platforms: []
developers: []
first_released: "~2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ikuraGAN"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Ikura GDL GAN animation

Animations from games made with IKURA GDL, a Japanese system for story games.

## How to recognise it

Files begin with `GANM0100` (GARbro).

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| GARbro (C#) | takes the pictures out |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: ikuraGAN](https://sembiance.com/fileFormatSamples/image/ikuraGAN/)

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

From GARbro: little-endian. The number of pictures is at offset 12. A list from offset 8,208 gives 16 bytes for each: a number, the picture it is based on, and its place and length. The pictures have 3 bytes per pixel and are packed.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro](https://github.com/morkt/GARbro), `Ikura/ArcGAN.cs`
