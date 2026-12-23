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
status: draft
needs: ["versions", "specification"]
---

# QRT Ray Tracer bitmap

QRT Ray Tracer bitmap is the default output format of the QRT Ray Tracer (also known as Quick Ray Tracer or QRT) software. It is an uncompressed truecolor raster image format.

This format is also used by the DKBTrace (DKB Ray Tracer) software, which uses a default filename of data.dis.

## How to recognise it

The QRT Ray Tracer software uses the .raw filename extension for this format. Some third-party applications use .qrt, though this conflicts with [QRT Ray Tracer scene description](https://fileformats.archiveteam.org/wiki/QRT_Ray_Tracer_scene_description) format.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| netpbm qrttoppm | decodes the picture |
| qrttoppm | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [QRT Ray Tracer source code](http://www.programmersheaven.com/download/14195/download.aspx) (RAYSRC.ZIP)
- [DKBTrace](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/DKB/)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): qrttoppm
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (format named QRT or DIS)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

None found yet.

## Samples

- [dexvert samples: qrt](https://sembiance.com/fileFormatSamples/image/qrt/)

## Original software

None recorded yet.

## Related formats

- [QRT Ray Tracer scene description](https://fileformats.archiveteam.org/wiki/QRT_Ray_Tracer_scene_description) (.QRT)
- [DKBTrace scene description](https://fileformats.archiveteam.org/wiki/DKBTrace_scene_description)

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

Files have a 4-byte header, containing the width and height. Each row has a 2-byte prefix containing the row number.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/QRT_Ray_Tracer_bitmap>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/QRT_Ray_Tracer_bitmap), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/qrt.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/qrt.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 379
