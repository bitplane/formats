---
id: fm-towns-tk4-graphic
name: "FM Towns TK4 graphic"
also_known_as: []
kinds: ["raster"]
extensions: ["tk4"]
mime_types: []
platforms: ["FM Towns"]
developers: ["Karou Uota"]
first_released: "<=1991"
date_basis: "sourced limit: the maker's description and the pictures on a free software disc are dated 19 October 1991"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fmTownsTK4"]
opened_by: "original software"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# FM Towns TK4 graphic

TK4 is a compressed picture format for the FM Towns, a Japanese computer by Fujitsu. It stores where the colours change, in the way of the [PIC](https://fileformats.archiveteam.org/wiki/PIC_(Yanagisawa)) format of the X68000.

## How to recognise it

Extension `.tk4`. Files begin with `TK4` and the byte `1A`.

## Versions and variants

An older format, TK3, is named by the author's own program.

## What opens it

No open reader for the full picture was found.

## Documentation

- `TK4.DOC`, by the author, Karou Uota (KXC), in Japanese: on [FM Towns Free Software Collection 4](https://archive.org/details/fm-towns-free-software-collection-4-disc-1). It gives the full header; some of the codes are named but not explained

## Samples

- [dexvert samples: fmTownsTK4](https://sembiance.com/fileFormatSamples/image/fmTownsTK4/)
- about 110 more .TK4 files are listed on FM Towns Free Software Collections 4, 6 and 11 on archive.org

## Original software

- TUG, FM Towns, by the format's author: shows and converts pictures, and writes TK4, TK3, PIC and TIFF. On [the same disc](https://archive.org/details/fm-towns-free-software-collection-4-disc-1)

## Related formats

- PIC (Yanagisawa, X68000), which RECOIL decodes

## Technical specification

After the signature: a mode, the width, the height and a 4-byte number smaller than the file. The colour changes and packed colours follow.

## Open questions and notes

- begins "TK4" 1A, then a mode word, width, height (512 by 48, 320 by 240 and 512 by 480 in the samples) and a 32-bit number smaller than the file
- the data after that looks packed
- no reader found in deark, RECOIL, abydos, wuimg, XnView or PNGCrushCS's lists

## Sources

- Date: the file list of [FM Towns Free Software Collection 4](https://archive.org/details/fm-towns-free-software-collection-4-disc-1)
- [dexvert: `src/format/unsupported.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/unsupported.js)
