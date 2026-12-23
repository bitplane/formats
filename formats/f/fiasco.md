---
id: fiasco
name: "FIASCO"
also_known_as: []
kinds: ["raster"]
extensions: ["fco"]
mime_types: []
platforms: []
developers: []
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: "FIASCO"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fiasco"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# FIASCO

FIASCO is an image and video format based on fractal compression. FIASCO stands for Fractal Image And Sequence Codec.

## How to recognise it

Files begin with a signature: the ASCII string "`FIASCO`", followed by a newline (`0x0a`).

Names other tools give it: `FIASCO image/video`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| netpbm fiascotopnm | decodes the picture |
| fiascotopnm | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Ullrich Hafner's FIASCO software 1.3](ftp://hpux.connect.org.uk/hpux/Physics/fiasco-1.3/fiasco-1.3-src-11.00.tar.gz)
- [FIASCO software 1.3](http://attila.kinali.ch/fiasco/fiasco-1.3.tar.bz2)
- [FIASCO software](https://github.com/megatherion/Fiasco) - Slightly updated version
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm) - Uses a fork of the FIASCO software

## Documentation

### More links

- [MultimediaWiki article](http://wiki.multimedia.cx/index.php?title=FIASCO)

## Samples

- <http://attila.kinali.ch/fiasco/fiasco-examples.tar>
- [dexvert samples: fiasco](https://sembiance.com/fileFormatSamples/image/fiasco/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/FIASCO>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FIASCO), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/fiasco.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/fiasco.js)
