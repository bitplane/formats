---
id: presage-shpd
name: "Presage SHPD picture sets (Macintosh)"
also_known_as: ["SHPD", "SHPT"]
kinds: ["game graphics, sprite or bitmap font", "raster"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Presage Software"]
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

# Presage SHPD picture sets (Macintosh)

Picture sets of the Macintosh versions of Lemmings, Oh No! More Lemmings and Prince of Persia. The resource fork of the graphics file has only a list of places. The pictures themselves are in the data fork, in most cases packed.

## How to recognise it

Files named `Graphics`, `BW Graphics` (Lemmings) or `Persia`, with resources of the type `SHPD` that are 12 bytes long. Prince of Persia also has resources of the type `SHPT`. Both forks of the file are needed.

## Versions and variants

| Game | List of offsets | Commands in colour |
|---|---|---|
| Lemmings | at the start of the set | skip or copy |
| Oh No! More Lemmings | the same, with 4 unknown bytes before each picture | the same |
| Prince of Persia | in the resource `SHPT` with the same number | repeat, copy, skip, loop |

## What opens it

| Program | What it does |
|---|---|
| resource_dasm | tools for Macintosh resources (C++); `render_sprite` with `--SHPD-v1` (Lemmings), `--SHPD-v2` (Oh No! More Lemmings) or `--SHPD-p` (Prince of Persia) saves the pictures from the original file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [resource_dasm, `Lemmings-PrinceOfPersia-SHPD.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Lemmings-PrinceOfPersia-SHPD.cc): the three forms
- [resource_dasm, `Presage.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Presage.cc): the commands of Prince of Persia
- [resource_dasm, `Presage-LZSS.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/DataCodecs/Presage-LZSS.cc): the packing

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Presage PPSS pictures (Macintosh)](../p/presage-ppss.md): a later format of the same maker, with the same packing and commands
- [Lemmings graphics set (VGAGR and GROUND)](../l/lemmings-graphics-set.md): the MS-DOS pictures of Lemmings
- [Prince of Persia pictures (DAT)](../p/prince-of-persia-graphics.md): the MS-DOS pictures of Prince of Persia
- [Prince of Persia 2 SHAP picture (Macintosh)](../p/prince-of-persia-2-shap.md): the second game on the Macintosh

## Technical specification

Numbers have the high byte first.

**Resource SHPD**, 12 bytes: 32-bit offset in the data fork, 32-bit packed size, 32-bit unpacked size. A packed size of 0 means that the data isn't packed.

**Packing.** As in [Presage PPSS](../p/presage-ppss.md#technical-specification), without the size in front.

**Lemmings.** The set starts with 32-bit offsets, one for each picture. The first one is also the end of the list. An offset of 0 is an empty place. If the very first number is 0, the whole data is one Macintosh `PICT`. A picture:

| Size | Meaning |
|---|---|
| 4 | unknown, only in Oh No! More Lemmings |
| 4 | origin, x and y |
| 2 | width |
| 2 | height |
| | pixels |

*Colour:* a control byte n. From 128 on, skip n − 127 pixels, which stay clear. Below, copy the next n + 1 pixels. Both run on across the ends of rows.

*Black and white:* for every 16 pixels a 16-bit mask and 16 bits of picture. A 1 in the mask means clear, otherwise a 1 in the picture is black. The width is rounded up to a multiple of 16.

**Prince of Persia.** The offsets are in the resource `SHPT`, FFFFFFFF for an empty place. A picture has width, height, origin x and origin y with 16 bits each.

*Black and white:* also mask and picture for every 16 pixels, but a 1 in the picture is always black. Where it is 0, a 1 in the mask means clear and a 0 white.

*Colour:* a command byte:

| Bits | Meaning |
|---|---|
| 7 | go to the next row first |
| 6, 5 | 00: repeat the next byte, 01: copy, 10: skip, 11: loop |
| 4 to 0 | count − 1. 31 means that the next byte + 32 is the value |

A repeat with the count 1 ends the picture. The loop marks a part that is done several times. A loop with the value 0 is its end.

## Open questions and notes

- Nothing in the data tells colour from black and white. The file names do.

## Sources

- Date: no source
- [resource_dasm, `README.md`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/README.md): games, file names and options
- [resource_dasm, `Lemmings-PrinceOfPersia-SHPD.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Lemmings-PrinceOfPersia-SHPD.cc)
- [resource_dasm, `Presage.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Presage.cc)
- [resource_dasm, `Presage-LZSS.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/DataCodecs/Presage-LZSS.cc)
