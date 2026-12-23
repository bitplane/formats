---
id: eclipse-proxy
name: "Eclipse proxy"
also_known_as: []
kinds: ["raster"]
extensions: ["pxy"]
mime_types: []
platforms: ["Silicon Graphics (IRIX)", "Windows"]
developers: ["Full Color Computing", "Alias Research"]
first_released: "~1993"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["eclipseProxy"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Eclipse proxy

A small preview copy of a picture in the image editor Eclipse, which ran on Silicon Graphics workstations and Windows. The full picture is in an [Eclipse TILE](../e/eclipse-tile.md) file.

## How to recognise it

Extension `.pxy`. Files begin with `AF CB` (wuimg).

Names other tools give it: `Eclipse Proxy Image`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: always RGB, header of 256 bytes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: eclipseProxy](https://sembiance.com/fileFormatSamples/image/eclipseProxy/)

## Original software

- [Alias Eclipse 3.1.3](https://archive.org/details/eclipse-3.1.3-irix-6.5.tar), Silicon Graphics (IRIX), archive.org

## Related formats

- [Eclipse TILE](../e/eclipse-tile.md): the full picture

## Technical specification

From wuimg: big-endian. `AF CB`, the size of the pixels, width and height, the width and height of the full picture (4 bytes each), and 16 unknown bytes. The pixels start at offset 256: four bytes each (unused, blue, green, red), bottom row first, not packed.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [wuimg: `src/auto.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/auto.c)
- [Wikipedia: Alias Eclipse](https://en.wikipedia.org/wiki/Alias_Eclipse)
