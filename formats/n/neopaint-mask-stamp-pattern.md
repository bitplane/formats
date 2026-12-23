---
id: neopaint-mask-stamp-pattern
name: "NeoPaint mask / stamp / pattern"
also_known_as: []
kinds: ["raster"]
extensions: ["npm", "stw", "pat"]
mime_types: []
platforms: []
developers: []
first_released: "~1993"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["neoPaintPattern"]
opened_by: "closed program only"
status: draft
needs: ["date", "versions", "specification", "reverse engineering"]
---

# NeoPaint mask / stamp / pattern

No description yet.

## How to recognise it

Names other tools give it: `NeoPaint Palette`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| deark, ImageMagick and FFmpeg | partial: the stamp (.stw) only, according to abydos's comparison table; not traced in their sources |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/master/SUPPORTED.md>

## Samples

- [dexvert samples: neoPaintPattern](https://sembiance.com/fileFormatSamples/image/neoPaintPattern/)

## Original software

- Exports: dexvert suggests stamping the pattern onto a canvas in DOS NeoPaint and saving that

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- XnView lists only the mask (.npm) and stamp (.stw)
- the pattern file has no known reader besides NeoPaint

## Sources

- Date: no source
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 294
- `sources/p3/abydos_supported.html` (survey file; public link needed)
- [dexvert: `src/format/image/neoPaintPattern.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/neoPaintPattern.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/)
