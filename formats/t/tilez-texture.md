---
id: tilez-texture
name: "Tilez texture"
also_known_as: []
kinds: ["texture"]
extensions: ["til"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=1998"
date_basis: "sourced"
registry_ids:
  just_solve: "Tilez texture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["tilezTexture"]
opened_by: "PNGCrushCS only"
status: draft
needs: ["versions", "specification"]
---

# Tilez texture

Tilez texture (.til) is a file format associated with the Tilez and Buttonz graphics applications for Windows (Windows 95/98 era). The applications were developed by Björn Ischo. A TIL file primarily stores a raster graphics image.

The application names are often written "Tilez!" and "Buttonz!".

TIL format is based on [QDB format](https://fileformats.archiveteam.org/wiki/QDB_(Robert_R._Marsh)) from the QDB database software by Robert R. Marsh.

There is also a .bff ("Button Factory File"?) format, which seems similar, but hasn't been studied.

## How to recognise it

A TIL file is a kind of QDB file; refer to [QDB (Robert R. Marsh)](https://fileformats.archiveteam.org/wiki/QDB_(Robert_R._Marsh)).

A TIL file starts with bytes `'Q' 'D' 'B' 0x00`, and (usually?) has an embedded [JPEG](../j/jpeg.md) file starting at offset 8.

Names other tools give it: `Tilez texture`, `Buttonz & Tilez texture :til:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | unpacks the pictures inside: layout from: real sample files; three samples; the picture inside is a JPEG; own claims: written files checked with XnView, IrfanView, ffmpeg |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: real sample files.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [PC Direkt 9/2002](https://archive.org/details/cdrom-pcd0902) → digicam/tools/Buttonz/bt.exe - Buttonz and Tilez v1.0
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

None found yet.

## Samples

- [PC Direkt 9/2002](https://archive.org/details/cdrom-pcd0902) → digicam/tools/Buttonz/bt.exe ([self-extracting ZIP](https://fileformats.archiveteam.org/wiki/self-extracting_ZIP)) → [Must install, or extract from _SETUP.1] → .../*.til
- [dexvert samples: tilezTexture](https://sembiance.com/fileFormatSamples/image/tilezTexture/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Tilez_texture>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Tilez_texture), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/TilezTexture`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/TilezTexture)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 77
