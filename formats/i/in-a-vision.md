---
id: in-a-vision
name: "In-A-Vision"
also_known_as: []
kinds: ["vector"]
extensions: ["pic"]
mime_types: []
platforms: ["Windows"]
developers: ["Micrografx"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "In-A-Vision"
  pronom: ["fmt/1481"]
  wikidata: ["Q105864576"]
  loc: []
  dexvert: ["inAVisionDrawing"]
opened_by: "closed program only"
status: researched
needs: ["specification", "samples", "reverse engineering"]
---

# In-A-Vision

Micrografx first drawing programs were called In-A-Vision/Draw, which was renamed to [Designer](https://fileformats.archiveteam.org/wiki/Micrografx_Draw). Later bought by Corel. (source: <https://en.wikipedia.org/wiki/Corel_Designer)>

## How to recognise it

Names other tools give it: `In-a-Vision drawing`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Micrografx In-A-Vision Drawing | not given | [fmt/1481](https://pronom.nationalarchives.gov.uk/fmt/1481) |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| Micrografx Windows Convert 2.x (1988) | original program: converts In-A-Vision and Designer .PIC to DXF |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [In-A-Vision Software](https://winworldpc.com/product/in-a-vision/123)
- [Micrografx Draw](https://winworldpc.com/product/micrografx-draw/104)
- [PIC to DWG Windows 2 Software](https://winworldpc.com/product/micrografx-windows-convert/2x)

## Documentation

None found yet.

## Samples

- [dexvert samples: inAVisionDrawing](https://sembiance.com/fileFormatSamples/image/inAVisionDrawing/)

## Original software

- [In-A-Vision](https://winworldpc.com/product/in-a-vision/123), Windows 1.x, WinWorld; writes the format
- [Micrografx Draw](https://winworldpc.com/product/micrografx-draw/104), WinWorld
- [Micrografx Windows Convert 2](https://winworldpc.com/product/micrografx-windows-convert/2x), WinWorld; reads the format and writes DXF

## Related formats

- [Micrografx Draw](../m/micrografx-draw.md): the later format

## Technical specification

What the ArchiveTeam wiki says:

### File Information

In-A-Vision drawing vector files saved in a propriety file format with the extension PIC. Later versions used the DRW format.

### Format Details

PIC files begin with the hex values `01FF0104 03060001 000401FF FFFF0020` (source: <https://file-extension.net/seeker/file_extension_pic)>

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 931](https://github.com/Hawkynt/PNGCrushCS/issues/931)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/In-A-Vision>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/In-A-Vision), CC0
- <https://winworldpc.com/product/micrografx-windows-convert/2x>
- [dexvert: `src/format/image/inAVisionDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/inAVisionDrawing.js)
- <https://pronom.nationalarchives.gov.uk/fmt/1481>
- <https://winworldpc.com/product/in-a-vision>
