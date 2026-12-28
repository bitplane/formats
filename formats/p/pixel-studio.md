---
id: pixel-studio
name: "Pixel Studio (FileStream)"
also_known_as: []
kinds: ["raster"]
extensions: ["ibw"]
mime_types: []
platforms: ["Windows"]
developers: ["FileStream"]
first_released: "<=2003"
date_basis: "sourced limit: the archive.org item of Pixel Studio 2.0 has the year 2003"
registry_ids:
  just_solve: "Pixel Studio (FileStream)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# Pixel Studio (FileStream)

Pixel Studio is a bitmapped graphics editor for Windows. It was developed by FileStream, Inc. Its main native file format is its IBW (Pixel Studio Work) graphics format.

The Windows converter Konvertor lists `.ibw` as "Image Broadway". Image Broadway is another picture program by FileStream.

## How to recognise it

The file starts with the bytes `2C 2D 00 00`. After them, at byte 14, comes the text `CDibImage`, by [TrID](https://mark0.net/soft-trid-e.html). Its rule rests on 6 files.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the picture was found.

| Program | What it does |
|---|---|
| Pixel Studio 2.0 (Windows, closed) | the format's own program |
| Konvertor (Windows, closed) | reads the file, by its own list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Pixel Studio website](https://web.archive.org/web/20061018184300/http://www.filestream.com/pixelstudio/) (2006 archive)
- [FileStream website](http://www.filestream.com/)
- [Image Broadway website](http://web.archive.org/web/2004id_/http://www.filestream.com/ib/) (2004 archive)

## Samples

None recorded yet.

## Original software

- [Pixel Studio 2.0](https://archive.org/details/pixel-studiov-2-2003) (2003), Windows; writes the format
- [Image Broadway](https://archive.org/details/tucows_245829_FileStream_Image_Broadway), Windows, in the Tucows archive, September 2004

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 856](https://github.com/Hawkynt/PNGCrushCS/issues/856)
- That Image Broadway saves the same kind of file as Pixel Studio is likely: the maker and the ending are the same. No sample was compared.

## Sources

- Date: [Pixel Studio 2.0](https://archive.org/details/pixel-studiov-2-2003) on archive.org
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
- [TrID](https://mark0.net/soft-trid-e.html), its definitions "Pixel Studio Work graphic"
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Pixel_Studio_(FileStream)), CC0
