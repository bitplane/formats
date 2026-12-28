---
id: lucasfilm-picture
name: "Lucasfilm picture"
also_known_as: []
kinds: ["raster"]
extensions: ["lff"]
mime_types: []
platforms: []
developers: []
first_released: "<=1997"
date_basis: "sourced limit: the date of the package on the Funet server; our estimate without a source: about 1984"
registry_ids:
  just_solve: "Lucasfilm picture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["lucasfilmPicture"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "specification"]
---

# Lucasfilm picture

A raster picture format from Lucasfilm, also called the Lucasfilm file format or LFF. It is closely related to [Pixar picture](../p/pixar-picture.md). It may be the same format or an earlier form of it.

## How to recognise it

Files begin with `80 E8`, though the ArchiveTeam wiki is not sure that all of them do. The extension is `.lff`.

Names other tools give it: `Prims :lff:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [LFF utilities](https://ftp.funet.fi/index/graphics/packages/lff/) | C source for reading the format, in one package |
| Konvertor | listed by the ArchiveTeam wiki |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LFF utilities](https://ftp.funet.fi/index/graphics/packages/lff/): `doc/lff.ps` inside `lff.tar.gz` describes the format

## Samples

- [dexvert samples: lucasfilmPicture](https://sembiance.com/fileFormatSamples/image/lucasfilmPicture/)

## Original software

None recorded yet.

## Related formats

- [Pixar picture](../p/pixar-picture.md): begins with the same two bytes

## Technical specification

Not written yet.

## Open questions and notes

- The package on the Funet server is dated February 1997. That is the date of the copy; the format is older, but no first date was found.
- PNGCrushCS has a "LucasFilm" reader, but its header does not match the bytes above, so it is not listed here.
- It is not known why XnView calls the format "Prims".

## Sources

- Date, as a limit: [LFF utilities](https://ftp.funet.fi/index/graphics/packages/lff/), February 1997
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Lucasfilm_picture), CC0
- <http://ftp.funet.fi/index/graphics/packages/lff/lff.tar.gz>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 250
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/LucasFilm`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/LucasFilm)
- <https://ftp.funet.fi/index/graphics/packages/lff/>
