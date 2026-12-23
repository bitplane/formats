---
id: fiasco
name: "FIASCO"
also_known_as: []
kinds: ["raster"]
extensions: ["fco"]
mime_types: []
platforms: []
developers: ["Ullrich Hafner"]
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: "FIASCO"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fiasco"]
opened_by: "library"
status: researched
needs: ["versions", "specification"]
---

# FIASCO

FIASCO (Fractal Image And Sequence Codec) is a format for pictures and films by Ullrich Hafner, made for a doctoral thesis. It is a form of fractal compression: parts of the picture are described with the help of other parts.

## How to recognise it

Files begin with a signature: the ASCII string "`FIASCO`", followed by a newline (`0x0a`).

Names other tools give it: `FIASCO image/video`.

## Versions and variants

Version 1.3 of the software is the one that can be found. A list of file versions was not found.

## What opens it

| Program | What it does |
|---|---|
| [FIASCO](https://github.com/megatherion/Fiasco) | the original software, slightly updated: reads and writes |
| Netpbm `fiascotopnm` and `pnmtofiasco` | read and write; based on the original software |
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Netpbm: fiascotopnm](https://netpbm.sourceforge.net/doc/fiascotopnm.html)
- [MultimediaWiki article](http://wiki.multimedia.cx/index.php?title=FIASCO) (did not answer when tried)

## Samples

- <http://attila.kinali.ch/fiasco/fiasco-examples.tar>
- [dexvert samples: fiasco](https://sembiance.com/fileFormatSamples/image/fiasco/)

## Original software

- [FIASCO 1.3](http://attila.kinali.ch/fiasco/fiasco-1.3.tar.bz2), source code; reads and writes

## Related formats

- [Fractal Image Format](../f/fractal-image-format.md): another format with fractal compression

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/FIASCO>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FIASCO), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/fiasco.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/fiasco.js)
- [FIASCO: `README`](https://github.com/megatherion/Fiasco/blob/master/README)
