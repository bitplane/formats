---
id: factory-1img-4img-8img
name: "Factory game pictures (1img, 4img, 8img)"
also_known_as: ["1img", "4img", "8img"]
kinds: ["game graphics, sprite or bitmap font", "icon or cursor"]
extensions: ["rsrc"]
mime_types: []
platforms: ["Classic Mac OS"]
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
needs: ["date", "developer", "samples", "documentation"]
---

# Factory game pictures (1img, 4img, 8img)

Small pictures of the Macintosh game Factory. Each resource is only the pixels of one picture with a fixed size. The digit in the type is the number of bits per pixel.

## How to recognise it

Only by the type of the resource and its size, since there is no header:

| Resource type | Width × height | Bits per pixel | Size in bytes |
|---|---|---|---|
| `1img` | 32 × 21 | 1 | 84 |
| `4img` | 32 × 21 | 4 | 336 |
| `8img` | 40 × 21 | 8 | 840 |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| resource_dasm | tools for Macintosh resources (C++); `render_sprite` with `--1img`, `--4img` or `--8img` saves the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [resource_dasm, `Factory-1img-4img-8img.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Factory-1img-4img-8img.cc): the three decoders

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Rows from the top, pixels from the left, no header and no padding. With 1 bit per pixel the leftmost pixel is the highest bit and 1 is black. With 4 bits the left pixel is in the upper half of the byte. 4 and 8 bits are numbers in a colour table that isn't part of the resource.

## Open questions and notes

- The pictures are really icons of 20 × 20 pixels. According to a comment in the decoder the last row is blank.

## Sources

- Date: no source
- [resource_dasm, `README.md`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/README.md): resource types and colour tables
- [resource_dasm, `Factory-1img-4img-8img.cc`](https://github.com/fuzziqersoftware/resource_dasm/blob/fc793422dd3cb5740aca4a7a81307de028c888f7/src/SpriteDecoders/Factory-1img-4img-8img.cc)
