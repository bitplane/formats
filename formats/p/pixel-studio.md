---
id: pixel-studio
name: "Pixel Studio (FileStream)"
also_known_as: []
kinds: ["raster"]
extensions: ["ibw"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2003"
date_basis: "sourced"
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

## How to recognise it

A possible signature is that IBW files start with bytes `0x2c 0x2d 0x00 0x00`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Pixel Studio 2.0 | the format's own program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Pixel Studio website](https://web.archive.org/web/20061018184300/http://www.filestream.com/pixelstudio/) (2006 archive)
- [FileStream website](http://www.filestream.com/)

## Samples

None recorded yet.

## Original software

- [Pixel Studio 2.0](https://archive.org/details/pixel-studiov-2-2003) (2003), Windows; writes the format

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 856](https://github.com/Hawkynt/PNGCrushCS/issues/856)
- TrID has no definition for it.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Pixel_Studio_(FileStream)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Pixel_Studio_(FileStream)), CC0
- <https://archive.org/details/pixel-studiov-2-2003>
