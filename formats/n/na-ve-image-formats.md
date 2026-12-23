---
id: na-ve-image-formats
name: "Naïve Image Formats"
also_known_as: []
kinds: ["raster"]
extensions: ["nie", "nii", "nia"]
mime_types: ["image/nie", "image/nii", "image/nia"]
platforms: []
developers: []
first_released: "2018 (draft)"
date_basis: "sourced"
registry_ids:
  just_solve: "Naïve Image Formats"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["naiveNIA", "naiveNIE"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# Naïve Image Formats

The Naïve Image Formats are a set of simple uncompressed raster image and animation file formats. They are loosely associated with Google's [Wuffs](https://fileformats.archiveteam.org/wiki/Wuffs) programming language. As of 2019-12, the specifications are a work in progress.

The formats are potentially usable as intermediate or "neutral" formats, similar to the [Netpbm formats](https://fileformats.archiveteam.org/wiki/Netpbm_formats) or [farbfeld](../f/farbfeld.md).

There are three formats:
- NIE - Still image
- NII - Animated image, out-of-band frames
- NIA - Animated image, in-band frames

## How to recognise it

All formats begin with bytes `6e c3 af`. The next byte is:
- `0x45` ('E') for NIE
- `0x49` ('I') for NII
- `0x41` ('A') for NIA

Names other tools give it: `Naive Image format NIA animated bitmaps`, `deark: nie (NIA)`, `Naive Image format NIE bitmap`, `deark: nie (NIE)`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: its source reads NIE, NII and NIA; the footer of the last two is ignored |
| abydosconvert | decodes the picture: marked "Partial" on its own list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [deark](https://entropymine.com/deark/)

## Documentation

- [nie-spec.md](https://github.com/google/wuffs/blob/master/doc/spec/nie-spec.md)

### More links

- [Naïve Image Formats (NIE, NII, NIA) Related Work](https://github.com/google/wuffs/blob/master/doc/spec/nie-related-work.md)

## Samples

- [dexvert samples: naiveNIA](https://sembiance.com/fileFormatSamples/image/naiveNIA/)
- [dexvert samples: naiveNIE](https://sembiance.com/fileFormatSamples/image/naiveNIE/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Na%C3%AFve_Image_Formats>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Na%C3%AFve_Image_Formats), CC0
- [deark: `modules/nie.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/nie.c)
- [abydos' format list](http://snisurset.net/code/abydos/)
