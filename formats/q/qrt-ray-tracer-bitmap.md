---
id: qrt-ray-tracer-bitmap
name: "QRT Ray Tracer bitmap"
also_known_as: ["DKB ray tracer (dis)", "DKBTrace dump"]
kinds: ["raster"]
extensions: ["raw", "qrt", "dis"]
mime_types: []
platforms: ["Amiga", "DOS", "Unix"]
developers: ["Steve Koren", "David Buck", "Aaron Collins"]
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

Pictures from QRT (Quick Ray Tracer) by Steve Koren, a program that computes pictures of three-dimensional scenes. DKBTrace, another ray tracer, uses the same format.

## How to recognise it

There is no signature. The extension is `.raw` in QRT itself. Other programs use `.qrt`, which is also the extension of QRT's scene files. DKBTrace calls its file `data.dis`.

## Versions and variants

### DKBTrace dump

The "dump" output of DKBTrace, the ray tracer by David Buck and Aaron Collins that later became POV-Ray, is the same format, usually with the extension `.dis`. DKBTrace could also write a "raw" format (three files, `.red`, `.grn` and `.blu`) and 24-bit Targa.

## What opens it

| Program | What it does |
|---|---|
| Netpbm | `qrttoppm` decodes the picture |
| XnView | in its format list, as QRT and as DKB |
| PNGCrushCS (C#, LGPL-3.0) | reads and writes `.dis` files under the name Vivid; checked by its author against XnView's DKB reader |
| [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer) | listed by the ArchiveTeam wiki |
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the maker.

- [qrttoppm](https://netpbm.sourceforge.net/doc/qrttoppm.html), Netpbm: only how to run it
- [DKBTrace 2.12 manual](https://github.com/OS2World/APP-GRAPHICS-Dkbtrace/blob/d0a8cda6d1f10882c0660dc16b53422d38891d46/dkb212dc/dkb212.doc) (text): `+fd` writes the "dump format (QRT-style)"
- [TGA2Dump](https://github.com/OS2World/APP-GRAPHICS-Dkbtrace/blob/d0a8cda6d1f10882c0660dc16b53422d38891d46/dkb212dc/tga2dump.doc), a converter that came with it
- [SPECIFIC.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FQRT%2FSPECIFIC.TXT): names `.RAW` as the ending of the pictures; the layout is not in it, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [dexvert samples: qrt](https://sembiance.com/fileFormatSamples/image/qrt/)

## Original software

- [DKBTrace](http://cd.textfiles.com/graphics16000/GENERAL/RAYTRACE/DKB/), which writes this format
- [QRT source code](http://www.programmersheaven.com/download/14195/download.aspx) (RAYSRC.ZIP)
- [DKBTrace 2.12](https://github.com/OS2World/APP-GRAPHICS-Dkbtrace); writes the format
- [DKBTrace 2.12, AGPL re-release](https://archive.org/details/dkb-trace212agpl) (archive.org)

## Related formats

- [QRT scene](../q/qrt-scene.md) and [DKBTrace scene](../d/dkbtrace-scene.md): text files from which the pictures are made

## Technical specification

From Netpbm's source. The width and the height come first, 2 bytes each and little-endian. Then every row has its number (2 bytes), all its red values, all its green values and all its blue values. Each value is one byte. Nothing is packed.

## Open questions and notes

- When DKBTrace first wrote this format was not found. Version 2.12 still did.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/QRT_Ray_Tracer_bitmap>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/QRT_Ray_Tracer_bitmap), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/qrt.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/qrt.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 379
- [Netpbm: `qrttoppm.c`](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/ppm/qrttoppm.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 110
- [DKBTrace manual](https://github.com/OS2World/APP-GRAPHICS-Dkbtrace/blob/d0a8cda6d1f10882c0660dc16b53422d38891d46/dkb212dc/dkb212.doc)
- [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/QRT_Ray_Tracer_bitmap)
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Vivid/VividFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Vivid/VividFile.cs)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
