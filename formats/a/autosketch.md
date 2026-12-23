---
id: autosketch
name: "AutoSketch"
also_known_as: ["SKD", "SKF", "QCAD thumbnail", "Autodesk QuickCAD / SKETCH thumbnail", "QuickCAD drawing", "QuickCAD / SKETCH thumbnail"]
kinds: ["vector"]
extensions: ["skd", "skf", "cad"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Autodesk"]
first_released: "~1986"
date_basis: "estimate, with a sourced limit of <=1988"
registry_ids:
  just_solve: "AutoSketch"
  pronom: ["x-fmt/306"]
  wikidata: ["Q48803704", "Q140368155"]
  loc: []
  dexvert: ["autoSketchDrawing", "autoDeskSketchThumbnail"]
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples", "reverse engineering"]
---

# AutoSketch

AutoSketch is a discontinued (2016) 2D vector graphics and CAD program from Autodesk.

It has native .skd and .skf file formats. Both are proprietary binary formats. .skt is also used as a template extension.

## How to recognise it

Older drawings (`.skd`) start with the text `AutoSketch drawing database`. Newer ones (`.skf`) start `0A 00 00 00 00 0B 03 34`, and the next two bytes tell the version.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `.skd` | by 1988 | DOS versions 1 to 3 and Windows version 2 | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AutoSketch), [x-fmt/306](https://pronom.nationalarchives.gov.uk/x-fmt/306) |
| `.skf`, bytes `30 32` | not found | Version 6 for Windows | [TrID](https://mark0.net/soft-trid-e.html) |
| `.skf`, bytes `31 32` | not found | Versions 7 and 8 | as above |
| `.skf`, bytes `31 33` | not found | Versions 9 and 10; version 10 came out on 14 November 2008 | as above, [Wikipedia](https://en.wikipedia.org/wiki/AutoSketch) |

### QuickCAD, and the preview picture

QuickCAD is another simple drawing program by Autodesk for Windows. Its drawings (`.cad`) start `0A 00 00 00 00 0B 03`, like AutoSketch's `.skf` files, and have the text `Build` at offset 15 ([TrID](https://mark0.net/soft-trid-e.html)).

Drawings of both programs hold a small preview picture. XnView reads the preview only, by the name in its format list. How to find it in the file was not found.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| AutoSketch 2.1fc for Windows (free from Autodesk) and AutoSketch 8 to 10 | original program: 2.1fc exists to convert old .SKD; 8 to 10 save DWG |
| XnView (closed) | the preview picture only, by the name in its format list |
| dexvert | identifies only |

This comes from an independent secondary source. No files have been opened to test it.

## Documentation

### More links

- [AutoSketch](https://en.wikipedia.org/wiki/AutoSketch)
- [Special AutoSketch Version 2.1 for converting older SKD files to version 2.1 so they can be opened with AutoSketch 5 and later.](https://web.archive.org/web/20040528172325/http://adeskftp.autodesk.com:80/prodsupp/retail/patches/sketch/sk_21fc.exe)

## Samples

- [dexvert samples: autoSketchDrawing](https://sembiance.com/fileFormatSamples/image/autoSketchDrawing/)
- [dexvert samples: autoDeskSketchThumbnail](https://sembiance.com/fileFormatSamples/image/autoDeskSketchThumbnail/)

## Original software

- [AutoSketch 10](https://archive.org/details/autosketch10) (2008), Windows, archive.org, which also has AutoSketch 9. Versions 8, 9 and 10 can save DWG.
- [QuickCAD 8](https://archive.org/details/quickcad) (2001), Windows, archive.org

## Related formats

- [AutoSketch icon library](../a/autosketch-icon-library.md)
- [DWG](../d/dwg-autocad-drawing.md) and [DXF](../d/dxf-drawing-interchange-format.md): later versions can save these, which is a way to convert drawings

## Technical specification

Not written yet.

## Open questions and notes

- The author of dexvert started a converter for `.skd` and stopped because of the many versions.

## Sources

- Date: <https://en.wikipedia.org/wiki/AutoSketch>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AutoSketch), CC0
- [dexvert: `src/format/image/autoSketchDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/autoSketchDrawing.js)
- <https://archive.org/details/autosketch10>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `AutoSketch for DOS Drawing`, `AutoSketch for Windows drawing`
- [dexvert: `autoSketchDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/autoSketchDrawing.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 57
- <https://archive.org/details/quickcad>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `QuickCAD Drawing`, `AutoSketch for Windows drawing`
