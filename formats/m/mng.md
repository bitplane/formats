---
id: mng
name: "MNG"
also_known_as: []
kinds: ["animation"]
extensions: ["mng"]
mime_types: ["video/x-mng"]
platforms: []
developers: ["PNG Development Group"]
first_released: "2001"
date_basis: "sourced"
registry_ids:
  just_solve: "MNG"
  pronom: ["fmt/528"]
  wikidata: ["Q904680"]
  loc: []
  dexvert: ["mng"]
opened_by: "library"
status: researched
needs: []
---

# MNG

Animated pictures built from [PNG](../p/png.md) and [JNG](../j/jng.md) pictures. The group behind PNG made it as a better animated [GIF](../g/gif.md), and approved version 1.0 in 2001. Few browsers ever supported it.

## How to recognise it

Begins with `8A 4D 4E 47 0D 0A 1A 0A` (`MNG` after the first byte). The extension is `.mng` and the media type is `video/x-mng`.

Names other tools give it: `Multiple-image Network Graphics bitmap`, `MNG video data`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| MNG 1.0 | 2001 | Everything below, plus sprites, pictures stored as differences, and layers | [specification](http://www.libpng.org/pub/mng/spec/) |
| MNG-LC | 2001 | "Low complexity": a smaller set for simple programs | [specification](http://www.libpng.org/pub/mng/spec/) |
| MNG-VLC | 2001 | "Very low complexity": smaller still | [specification](http://www.libpng.org/pub/mng/spec/) |

PRONOM lists one kind, [fmt/528](https://pronom.nationalarchives.gov.uk/fmt/528).

## What opens it

| Program | What it does |
|---|---|
| [libmng](https://sourceforge.net/projects/libmng/) (C) | the usual library; reads and writes |
| ImageMagick | reads and writes |
| [abydos](http://snisurset.net/code/abydos/) | reads; its author says that it handles most features, more than libmng |
| Gwenview, IrfanView (plug-in) | show files |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it. Mozilla browsers could show MNG until 2003, when the code was taken out.

## Documentation

- [MNG 1.0](http://www.libpng.org/pub/mng/spec/), the full specification
- [MNG home page](http://www.libpng.org/pub/mng/)
- [MNG on Wikipedia](https://en.wikipedia.org/wiki/Multiple-image_Network_Graphics)

## Samples

- [dexvert samples: mng](https://sembiance.com/fileFormatSamples/image/mng/)

## Original software

None recorded yet.

## Related formats

- [PNG](../p/png.md), [JNG](../j/jng.md): the pictures inside
- [APNG](../a/apng.md): a simpler animated PNG that browsers support

## Technical specification

The file has the same structure as PNG: chunks with a length, a name of four letters, data and a checksum. `MHDR` comes first and gives the size and the speed. After it come whole PNG or JNG pictures without their signatures, and chunks that place, repeat or show them. `MEND` ends the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.wikidata.org/wiki/Q904680>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MNG), CC0
- [dexvert: `src/format/image/mng.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/mng.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 287
- [MNG 1.0](http://www.libpng.org/pub/mng/spec/)
- <https://en.wikipedia.org/wiki/Multiple-image_Network_Graphics>
- <http://snisurset.net/code/abydos/>
