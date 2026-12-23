---
id: farbfeld
name: "Farbfeld"
also_known_as: []
kinds: ["raster"]
extensions: ["ff"]
mime_types: []
platforms: []
developers: ["suckless.org"]
first_released: "2016"
date_basis: "sourced"
registry_ids:
  just_solve: "Farbfeld"
  pronom: ["fmt/1133"]
  wikidata: []
  loc: []
  dexvert: ["farbfeld"]
opened_by: "library"
status: researched
needs: []
---

# Farbfeld

Farbfeld is a very simple picture format by the suckless.org project. It has no compression, and is meant for passing pictures from one program to another. Every pixel has 16 bits each for red, green, blue and transparency.

## How to recognise it

Files begin with `farbfeld`.

Names other tools give it: `deark: farbfeld`.

## Versions and variants

The format has only one version. Four releases of the tools came out between January 2016 and April 2018. PRONOM: [fmt/1133](https://pronom.nationalarchives.gov.uk/fmt/1133).

## What opens it

| Program | What it does |
|---|---|
| [farbfeld](https://tools.suckless.org/farbfeld/) | the makers' own tools: convert to and from PNG and JPEG, and to PPM |
| Farbfeld Utilities | many small programs that read and write it |
| ImageMagick | reads and writes, from 7.0.10-45 |
| image-rs | reads and writes |
| deark | decodes the picture |
| wuimg | decodes the picture |
| abydos | decodes the picture |
| GIMP | used by dexvert |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [farbfeld website](https://tools.suckless.org/farbfeld/): has the full description

## Samples

- [dexvert samples: farbfeld](https://sembiance.com/fileFormatSamples/image/farbfeld/)

## Original software

- [farbfeld](https://tools.suckless.org/farbfeld/), source code

## Related formats

None recorded yet.

## Technical specification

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
- [farbfeld website](https://tools.suckless.org/farbfeld/)
