---
id: webshots-picture
name: "Webshots picture"
also_known_as: []
kinds: ["raster"]
extensions: ["wbz", "wb1", "wbd", "wbc", "wbp"]
mime_types: []
platforms: []
developers: ["Webshots"]
first_released: "~1997"
date_basis: "estimate, with a sourced limit of >=1995"
registry_ids:
  just_solve: "Webshots picture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["webshotsPicture"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "specification"]
---

# Webshots picture

Wallpaper pictures and collections of them for Webshots, a program that changes the picture on the desktop. Inside are ordinary [JPEG](../j/jpeg.md) pictures, partly scrambled in some files.

## How to recognise it

| Extension | Start of the file |
|---|---|
| `.wbz` | `43 AB 91 67` |
| `.wbc` | `AB 16 FA 95` |
| `.wb1` | the text `WWBB1111` |

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Ultimate Webshots Converter (UWC) | open source; turns the files into ordinary pictures; kUWC is a version in Python |
| XnView | in its list of formats; how much it reads was not found |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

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

- [JPEG](../j/jpeg.md): what the files hold

## Technical specification

Not written yet.

## Open questions and notes

- The UWC project describes the layout in three PDF files, linked above. They were not read for this page (not checked), because the site refuses automated readers. A summary can still be written.
- The company was founded in September 1995. Its desktop program came later, so the date is an estimate.
- The reader in PNGCrushCS does not say where its layout comes from.

## Sources

- Date: <https://en.wikipedia.org/wiki/Webshots>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Webshots_picture), CC0
- <http://uwc.setaou.net/>
- <http://downloads.sourceforge.net/uwc/WBZ-File-Format.pdf>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/WebShots`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/WebShots)
- [TrID definitions](https://mark0.net/soft-trid-e.html)
- [Wikipedia: Webshots](https://en.wikipedia.org/wiki/Webshots)
