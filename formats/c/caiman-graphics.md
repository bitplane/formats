---
id: caiman-graphics
name: "Caiman graphics"
also_known_as: ["GFX Data File"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["dat"]
mime_types: []
platforms: ["Windows"]
developers: ["Caiman"]
first_released: "<=2000"
date_basis: "sourced limit: `Gfx/Escalera.DAT` on the disc of [Yo Matías: Fantasmas y Calabazas](https://archive.org/details/yomatias2), 23 August 2000"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["caimanGraphics"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# Caiman graphics

A pack of pictures for games by Caiman, such as Yo Matias II.

## How to recognise it

The file starts with the text `GFX Data File.` and the byte `1A`. The extension is `.dat`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: "GFX Data File" packs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [wuimg: `caiman.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/caiman.c), a reader

## Samples

- [dexvert samples: caimanGraphics](https://sembiance.com/fileFormatSamples/image/caimanGraphics/)
- [Yo Matías: Fantasmas y Calabazas](https://archive.org/details/yomatias2): `yomatias2.iso`, folder `Gfx`, 12 `.DAT` files, for example `Escalera.DAT`. They were not opened

## Original software

- [Yo Matías: Fantasmas y Calabazas](https://archive.org/details/yomatias2) (2001, Windows), the disc of the game. It was not opened for this page.

## Related formats

- [BMP](../b/bmp.md): the pictures are stored in a similar way

## Technical specification

From wuimg's source. Numbers are little-endian. After the 15 bytes at the start comes the number of pictures (2 bytes), then a list: a name of 32 bytes and a place of 4 bytes for each. A picture starts with `info` and a header of 47 bytes: width, height, bits per pixel (8 or 24), some flags and a centre point. One flag gives the order of the colours, another seems to make magenta transparent. With 8 bits a palette follows, marked `pal `. The pixels come after `data`, without packing.

## Open questions and notes

None recorded yet.

## Sources

- Date: `Gfx/Escalera.DAT` on the disc of [Yo Matías: Fantasmas y Calabazas](https://archive.org/details/yomatias2), 23 August 2000
- [wuimg: `src/lib/caiman.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/caiman.c)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Caiman graphics Data`
