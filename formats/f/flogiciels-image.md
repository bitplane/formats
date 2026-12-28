---
id: flogiciels-image
name: "Flogiciels image"
also_known_as: []
kinds: ["raster"]
extensions: ["cpt", "lcr"]
mime_types: []
platforms: []
developers: []
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["flogicielsImage"]
opened_by: "unproven decoder only"
status: researched
needs: ["date", "specification", "original software"]
---

# Flogiciels image

Picture files with the extensions `.cpt` and `.lcr`. According to dexvert, they are ordinary [BMP](../b/bmp.md) pictures scrambled with a password by a small program called CRYPTON, from 1995.

## How to recognise it

Extension `.cpt` or `.lcr`.

Names other tools give it: `Flogiciels Image`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| vibeExtract (AI-written decoder in dexvert) | decodes the picture: the files are ordinary BMP pictures scrambled by a small program named CRYPTON (1995); the decoder works out the password from the fixed bytes of a BMP header |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [dexvert: `flogicielsImage.py`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibeExtract/flogicielsImage/flogicielsImage.py), AI-written source code

## Samples

- [dexvert samples: flogicielsImage](https://sembiance.com/fileFormatSamples/image/flogicielsImage/)

## Original software

Not found. The titles on archive.org and the repositories on GitHub were searched for the name on 28 December 2026. The site flogiciels.com, as saved in 2013, is about something else.

## Related formats

- [BMP](../b/bmp.md): the picture inside

## Technical specification

From dexvert's AI-written decoder only: the file is a scrambled BMP. The start of a BMP file is always much the same, so the password can be worked out from it.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 812](https://github.com/Hawkynt/PNGCrushCS/issues/812)

## Sources

- Date: no source
- [dexvert: `bin/vibeExtract/flogicielsImage/flogicielsImage.py`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibeExtract/flogicielsImage/flogicielsImage.py)
