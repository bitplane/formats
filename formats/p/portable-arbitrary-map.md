---
id: portable-arbitrary-map
name: "Portable Arbitrary Map"
also_known_as: []
kinds: ["raster"]
extensions: ["pam"]
mime_types: ["image/x-portable-arbitrarymap"]
platforms: []
developers: ["Netpbm project"]
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: "Portable Arbitrary Map"
  pronom: ["fmt/405"]
  wikidata: []
  loc: []
  dexvert: ["pam"]
opened_by: "library"
status: researched
needs: []
---

# Portable Arbitrary Map

PAM (Portable Arbitrary Map) is one of the native image file formats of the [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm) software. It is newer than the other [Netpbm formats](https://fileformats.archiveteam.org/wiki/Netpbm_formats) (PBM, PGM, PPM). The main advantages of PAM are that it supports transparency, and that new features can be added to it. The main disadvantage is that it is not as widely supported by third-party software.

## How to recognise it

Files begin with ASCII characters "`P7`", followed by a newline (`0x0A`).

Note that this is a little different from PBM/PGM/PPM format, in which the third byte does not have to be a newline.

Names other tools give it: `Portable Arbitrary Map bitmap`, `Portable Any Map`, `Netpbm PAM image file`, `piped pam sequence (pam_pipe)`, `PAM :pam:`.

XV thumbnail files also begin with `P7`, but they have a different header.

## Versions and variants

There is one version. The kinds of picture, called tuple types, are `BLACKANDWHITE`, `GRAYSCALE` and `RGB`, each with or without `_ALPHA` ([Netpbm](https://netpbm.sourceforge.net/doc/pam.html)).

## What opens it

| Program | What it does |
|---|---|
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads and writes |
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
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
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

The header is lines of text: `P7`, then one line for each of `WIDTH`, `HEIGHT`, `DEPTH` (values per pixel) and `MAXVAL` (the highest value) with its number, in any order, optionally `TUPLTYPE` with the kind of picture, and at the end `ENDHDR`. Lines that start with `#` are comments, and empty lines are allowed. The values follow, from the top row down and with all values of a pixel together, as plain numbers, not compressed: one byte each, or two with the high byte first when the highest value is over 255. A file can hold several pictures, one after another.

In `BLACKANDWHITE` pictures 1 is white, not black as in PBM.

### Disambiguation

Some sources wrongly call this format "Portable Any Map". "Portable anymap" is PNM, the group name for PBM, PGM and PPM.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Portable_Arbitrary_Map>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Portable_Arbitrary_Map), CC0
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/pam.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pam.js)
- <https://netpbm.sourceforge.net/doc/pam.html>
