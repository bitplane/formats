---
id: webshots-picture
name: "Webshots picture"
also_known_as: []
kinds: ["raster"]
extensions: ["wbz", "wb1", "wbd", "wbc", "wbp"]
mime_types: []
platforms: []
developers: []
first_released: "~1997"
date_basis: "estimate, with a sourced limit of >=1995"
registry_ids:
  just_solve: "Webshots picture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["webshotsPicture"]
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# Webshots picture

Webshots picture is a family of proprietary raster image file formats associated with the Webshots Desktop application (predecessor of Smile Desktop).

A Webshots file contains one or more embedded [JPEG](../j/jpeg.md) files. Part of the JPEG file may be obfuscated.

## How to recognise it

WBC files begin with bytes `AB 16 FA 95`.

WBZ files begin with bytes `43 AB 91 67`.

Names other tools give it: `Webshots Image`, `WebShots Collection`, `WebShots :wbc:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| UWC, Ultimate Webshots Converter (Visual Basic, open source) and kUWC (Python) | decodes the picture: named by the wiki, with PDF descriptions of WBZ, WBC and WBX by the same project |
| XnView | unpacks the pictures inside: JPEGs inside, some scrambled; reverse-engineering notes linked from the wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [UWC](http://uwc.setaou.net/): Ultimate Webshots Converter; open source [Visual Basic](https://fileformats.archiveteam.org/wiki/Visual_Basic) utility
- [kUWC](http://sourceforge.net/projects/uwc/files/kUWC%20%28UWC%20for%20Linux%29/): [Python](https://fileformats.archiveteam.org/wiki/Python) port of UWC

## Documentation

Information obtained by reverse engineering:
- [WBZ File Format](http://downloads.sourceforge.net/uwc/WBZ-File-Format.pdf)
- [WBC File Format](http://downloads.sourceforge.net/uwc/WBC-File-Format.pdf)
- [WBX](http://downloads.sourceforge.net/uwc/WBX-File-Format.pdf) (a format used within WBZ)

- Notes: WBZ, WBC and WBX descriptions, from reverse engineering

## Samples

- [dexvert samples: webshotsPicture](https://sembiance.com/fileFormatSamples/image/webshotsPicture/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS's WebShots entry names no source and has no outside check
- not credited

## Sources

- Date: <https://en.wikipedia.org/wiki/Webshots>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Webshots_picture), CC0
- <http://uwc.setaou.net/>
- <http://downloads.sourceforge.net/uwc/WBZ-File-Format.pdf>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/WebShots`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/WebShots)
