---
id: farbfeld
name: "Farbfeld"
also_known_as: []
kinds: ["raster"]
extensions: ["ff"]
mime_types: []
platforms: []
developers: []
first_released: "2016"
date_basis: "sourced"
registry_ids:
  just_solve: "Farbfeld"
  pronom: ["fmt/1133"]
  wikidata: []
  loc: []
  dexvert: ["farbfeld"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# Farbfeld

farbfeld is a simple uncompressed raster graphics format (for use with pipes). It supports 16 bits/sample RGBA color.

## How to recognise it

Files begin with ASCII "`farbfeld`".

Names other tools give it: `deark: farbfeld`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Farbfeld Image Format | not given | [fmt/1133](https://pronom.nationalarchives.gov.uk/fmt/1133) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| image-rs | reads and writes |
| deark | decodes the picture |
| wuimg | decodes the picture |
| abydosconvert | decodes the picture |
| GIMP | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [farbfeld](https://tools.suckless.org/farbfeld/) reference software
- [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities)
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick), as of v7.0.10-45
- [deark](https://entropymine.com/deark/)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

### More links

- [farbfeld website](https://tools.suckless.org/farbfeld/)

## Samples

- [dexvert samples: farbfeld](https://sembiance.com/fileFormatSamples/image/farbfeld/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Description

Start with header, and then data. Header consist of ASCII text "`farbfeld`", and then 32-bit width, and then 32-bit height. Data is starting top left corner and going right, each pixel is: 16-bits red, 16-bits green, 16-bits blue, 16-bits alpha. All numbers are unsigned big-endian.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Farbfeld>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Farbfeld), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 258
- [dexvert: `src/format/image/farbfeld.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/farbfeld.js)
