---
id: na-ve-image-formats
name: "Naïve Image Formats"
also_known_as: ["NIE", "NII", "NIA"]
kinds: ["raster"]
extensions: ["nie", "nii", "nia"]
mime_types: ["image/nie", "image/nii", "image/nia"]
platforms: []
developers: ["Google (Wuffs project)"]
first_released: "2018"
date_basis: "sourced; a draft"
registry_ids:
  just_solve: "Naïve Image Formats"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["naiveNIA", "naiveNIE"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Naïve Image Formats

Three very simple formats without packing, from the Wuffs project at Google. NIE is for single pictures. NIA and NII are for animations. They are meant for passing pictures between programs.

## How to recognise it

All formats begin with bytes `6e c3 af`. The next byte is:
- `0x45` ('E') for NIE
- `0x49` ('I') for NII
- `0x41` ('A') for NIA

Names other tools give it: `Naive Image format NIA animated bitmaps`, `deark: nie (NIA)`, `Naive Image format NIE bitmap`, `deark: nie (NIE)`.

## Versions and variants

There is only version 1. The description is still called a draft, "as of November 2021", and could change.

## What opens it

| Program | What it does |
|---|---|
| [Wuffs](https://github.com/google/wuffs) | the owner's own project |
| [deark](https://entropymine.com/deark/) | reads NIE, NII and NIA; skips the end part of the last two |
| [abydos](http://snisurset.net/code/abydos/) | reads; marked "Partial" on its own list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Naïve Image Formats](https://github.com/google/wuffs/blob/f2828ab7f9c1df8ae4a0494ca623e69e0d99ef1e/doc/spec/nie-spec.md), the full specification
- [Related work](https://github.com/google/wuffs/blob/f2828ab7f9c1df8ae4a0494ca623e69e0d99ef1e/doc/spec/nie-related-work.md): how the formats compare with others

## Samples

- [dexvert samples: naiveNIA](https://sembiance.com/fileFormatSamples/image/naiveNIA/)
- [dexvert samples: naiveNIE](https://sembiance.com/fileFormatSamples/image/naiveNIE/)

## Original software

None recorded yet.

## Related formats

- [farbfeld](../f/farbfeld.md): the same idea
- [PBM, PGM and PPM](../p/pbm-pgm-ppm.md): older simple formats

## Technical specification

A NIE file has 16 bytes of header and then the pixels. Little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `6E C3 AF 45` ("nïE") |
| 4 | 1 | `FF`, version 1 |
| 5 | 1 | `b`: the order is blue, green, red, transparency |
| 6 | 1 | `n` or `p`: whether the colours were already multiplied by the transparency |
| 7 | 1 | `4` or `8` bytes per pixel |
| 8 | 4 | width |
| 12 | 4 | height |

NIA has the same header with `A`. Then come the pictures, each as a time (8 bytes) and a whole NIE file with its header. With 4 bytes per pixel and an odd width and height, 4 zero bytes fill it up. NII holds only the times, and the pictures are elsewhere; bytes 4 to 7 of its header are `FF`. A time says when the picture ends, counted from the start of the animation. Both end with 8 bytes whose highest bit is set: the number of times to play, 0 for ever. Times are counted in 1/705,600,000 of a second.

## Open questions and notes

None recorded yet.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Na%C3%AFve_Image_Formats), CC0
- [deark: `modules/nie.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/nie.c)
- [abydos' format list](http://snisurset.net/code/abydos/)
- Date: <https://fileformats.archiveteam.org/wiki/Na%C3%AFve_Image_Formats>
- [Naïve Image Formats](https://github.com/google/wuffs/blob/f2828ab7f9c1df8ae4a0494ca623e69e0d99ef1e/doc/spec/nie-spec.md)
