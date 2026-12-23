---
id: fm-towns-tk4-graphic
name: "FM Towns TK4 graphic"
also_known_as: []
kinds: ["raster"]
extensions: ["tk4"]
mime_types: []
platforms: ["FM Towns"]
developers: []
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fmTownsTK4"]
opened_by: "nothing found"
status: draft
needs: ["date", "versions", "specification", "reverse engineering"]
---

# FM Towns TK4 graphic

No description yet.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

## Documentation

- Notes: TK4.DOC by the author, KXC KAROU UOTA (Japanese): full header, colour-change points and chains in the manner of Yanagisawa's PIC, difference-coded colours; the dither block and exact codes are named, not spelled out

## Samples

- [dexvert samples: fmTownsTK4](https://sembiance.com/fileFormatSamples/image/fmTownsTK4/)
- about 110 more .TK4 files are listed on FM Towns Free Software Collections 4, 6 and 11 on archive.org

## Original software

- TUG; FM Towns; viewer and converter; the format owner's own
- Where: TUG, the author's own viewer and converter, is on the same disc
- Exports: TUG saves uncompressed TIFF, PIC, TK3 and TK4, so exact comparison pictures can be made
- Best starting point available: only a viewer or converter

## Related formats

- PIC (Yanagisawa, X68000), which RECOIL decodes

## Technical specification

Not written yet.

## Open questions and notes

- begins "TK4" 1A, then a mode word, width, height (512 by 48, 320 by 240 and 512 by 480 in the samples) and a 32-bit number smaller than the file
- the data after that looks packed
- no reader found in deark, RECOIL, abydos, wuimg, XnView or PNGCrushCS's lists

## Sources

- Date: no source
- <https://archive.org/details/fm-towns-free-software-collection-4-disc-1> samples/fmTownsTK4
- [dexvert: `src/format/unsupported.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/unsupported.js)
- <https://archive.org/details/fm-towns-free-software-collection-4-disc-1>
