---
id: portable-arbitrary-map
name: "Portable Arbitrary Map"
also_known_as: []
kinds: ["raster"]
extensions: ["pam"]
mime_types: ["image/x-portable-arbitrarymap"]
platforms: []
developers: []
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: "Portable Arbitrary Map"
  pronom: ["fmt/405"]
  wikidata: []
  loc: []
  dexvert: ["pam"]
opened_by: "library"
status: draft
needs: ["versions"]
---

# Portable Arbitrary Map

PAM (Portable Arbitrary Map) is one of the native image file formats of the [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm) software. It is newer than the other [Netpbm formats](https://fileformats.archiveteam.org/wiki/Netpbm_formats) (PBM, PGM, PPM). The main advantages of PAM are that it supports transparency, and that new features can be added to it. The main disadvantage is that it is not as widely supported by third-party software.

## How to recognise it

Files begin with ASCII characters "`P7`", followed by a newline (`0x0A`).

Note that this is a little different from PBM/PGM/PPM format, in which the third byte does not have to be a newline.

Names other tools give it: `Portable Arbitrary Map bitmap`, `Portable Any Map`, `Netpbm PAM image file`, `piped pam sequence (pam_pipe)`, `PAM :pam:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Portable Any Map | not given | [fmt/405](https://pronom.nationalarchives.gov.uk/fmt/405) |

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads and writes |
| ImageMagick | reads and writes |
| image-rs | reads and writes |
| ffmpeg | decodes the picture |
| iio2png | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| tomsViewer (run by dexvert, win7) | another old program |
| paintDotNet (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm)
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [FFmpeg](https://fileformats.archiveteam.org/wiki/FFmpeg)
- [deark](https://entropymine.com/deark/)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- [PAM Format Specification](http://netpbm.sourceforge.net/doc/pam.html)

### More links

- [PAM graphics format](https://en.wikipedia.org/wiki/PAM_graphics_format)

## Samples

- [dexvert samples: pam](https://sembiance.com/fileFormatSamples/image/pam/)

## Original software

None recorded yet.

## Related formats

- [Netpbm formats](https://fileformats.archiveteam.org/wiki/Netpbm_formats)

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Disambiguation

Some sources incorrectly name this format "Portable Any Map". "Portable anymap" is [PNM](https://fileformats.archiveteam.org/wiki/Netpbm_formats), not PAM.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Portable_Arbitrary_Map>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Portable_Arbitrary_Map), CC0
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/pam.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pam.js)
