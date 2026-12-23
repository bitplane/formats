---
id: pfm-portable-float-map
name: "PFM (Portable Float Map)"
also_known_as: []
kinds: ["raster"]
extensions: ["pfm"]
mime_types: []
platforms: []
developers: []
first_released: "~2001"
date_basis: "estimate, with a sourced limit of >=1988"
registry_ids:
  just_solve: "PFM (Portable Float Map)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pfm"]
opened_by: "library"
status: researched
needs: ["date"]
---

# PFM (Portable Float Map)

PFM (Portable FloatMap) is the unofficial floating point [Netpbm image format](https://fileformats.archiveteam.org/wiki/Netpbm_formats).

Such a format has been invented multiple times, in incompatible ways. The most standard version of it is probably the one supported by [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm), which apparently came from the HDR Shop graphics software.

See also [Augmented PFM](../a/augmented-pfm.md).

## How to recognise it

Files begin with ASCII characters "`PF`" or "`Pf`, followed by a whitespace character.

See also [Augmented PFM](../a/augmented-pfm.md) and [PACKFILE (Brad Smith)](https://fileformats.archiveteam.org/wiki/PACKFILE_(Brad_Smith)).

Names other tools give it: `Portable Float Map color bitmap`, `piped pfm sequence (pfm_pipe)`, `PFM :pfm:`, `image/x-pfm`.

## Versions and variants

| Variant | What differs | Source |
|---|---|---|
| Usual | rows run from bottom to top | [Netpbm](https://netpbm.sourceforge.net/doc/pfm.html), [Paul Debevec](https://www.pauldebevec.com/Research/HDR/PFM/) |
| Photoshop | rows run from top to bottom; otherwise the same | Netpbm |
| [Augmented PFM](../a/augmented-pfm.md) | a separate format | ArchiveTeam wiki |

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads and writes |
| netpbm pfmtopam | decodes the picture |
| ffmpeg | decodes the picture |
| wuimg | decodes the picture |
| abydosconvert | decodes the picture |
| tomsViewer (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

### More links

- [Netpbm: PFM graphic image file format](http://netpbm.sourceforge.net/doc/pfm.html)
- [PFM Portable FloatMap Image Format](http://www.pauldebevec.com/Research/HDR/PFM/)

## Samples

- [dexvert samples: pfm](https://sembiance.com/fileFormatSamples/image/pfm/)

## Original software

None recorded yet.

## Related formats

- [PBM, PGM and PPM](../p/pbm-pgm-ppm.md): the formats it was modelled on
- [PHM](../p/phm.md): the same with 16-bit floating point
- [Augmented PFM](../a/augmented-pfm.md)

## Technical specification

Three lines of text and then plain pixels. The first line is `PF` for colour or `Pf` for grey, the second the width and height, the third a number: negative means little-endian, positive big-endian, and its size is a scale factor. Samples are 32-bit floating-point numbers, in the order red, green, blue.

## Open questions and notes

- Netpbm's manual says that several formats of this name exist and that none has an authoritative description.

## Sources

- Date: <https://en.wikipedia.org/wiki/Netpbm>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PFM_(Portable_Float_Map)), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/pfm.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pfm.js)
- <https://netpbm.sourceforge.net/doc/pfm.html>
