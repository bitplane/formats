---
id: qrt-ray-tracer-bitmap
name: "QRT Ray Tracer bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["raw", "qrt", "dis"]
mime_types: []
platforms: []
developers: []
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: "QRT Ray Tracer bitmap"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["qrt"]
opened_by: "library"
status: researched
needs: ["documentation"]
---

# QRT Ray Tracer bitmap

Pictures from QRT (Quick Ray Tracer), a program that computes pictures of three-dimensional scenes. DKBTrace, another ray tracer, uses the same format.

## How to recognise it

There is no signature. The extension is `.raw` in QRT itself. Other programs use `.qrt`, which is also the extension of QRT's scene files. DKBTrace calls its file `data.dis`.

## Versions and variants

Only one is known.

## What opens it

| Program | What it does |
|---|---|
| Netpbm | `qrttoppm` decodes the picture |
| Pillow, with a plugin by others | reads, with conditions |
| XnView | in its format list |
| [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer) | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the maker.

- [qrttoppm](https://netpbm.sourceforge.net/doc/qrttoppm.html), Netpbm: only how to run it

## Samples

- [dexvert samples: qrt](https://sembiance.com/fileFormatSamples/image/qrt/)

## Original software

- [DKBTrace](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/DKB/), which writes this format
- [QRT source code](http://www.programmersheaven.com/download/14195/download.aspx) (RAYSRC.ZIP)

## Related formats

- QRT and DKBTrace scene descriptions: text files from which the pictures are made

## Technical specification

From Netpbm's source. The width and the height come first, 2 bytes each and little-endian. Then every row has its number (2 bytes), all its red values, all its green values and all its blue values. Each value is one byte. Nothing is packed.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/QRT_Ray_Tracer_bitmap>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/QRT_Ray_Tracer_bitmap), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/qrt.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/qrt.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 379
- [Netpbm: `qrttoppm.c`](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/ppm/qrttoppm.c)
