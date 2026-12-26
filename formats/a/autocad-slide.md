---
id: autocad-slide
name: "AutoCAD Slide"
also_known_as: []
kinds: ["vector"]
extensions: ["sld"]
mime_types: ["image/vnd.sld"]
platforms: ["DOS", "Windows", "Classic Mac OS"]
developers: ["Autodesk"]
first_released: "~1983"
date_basis: "estimate, with a sourced limit of >=1982"
registry_ids:
  just_solve: "AutoCAD Slide"
  pronom: ["x-fmt/105"]
  wikidata: []
  loc: []
  dexvert: ["autoCADSlide"]
opened_by: "library"
status: researched
needs: ["date"]
---

# AutoCAD Slide

An AutoCAD Slide (or Autodesk Slide) is a screen image from Autodesk/[AutoCAD](https://fileformats.archiveteam.org/wiki/AutoCAD) saved by the MSLIDE command and read by the VSLIDE command. It consists of a header followed by records specifying vector graphics.

See also [AutoCAD Slide Library](../a/autocad-slide-library.md).

## How to recognise it

The file starts with the text `AutoCAD Slide` and the bytes `0D 0A 1A 00`. The extension is `.sld`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Before Release 9 | not found | An older header; not described by Autodesk's page | [Autodesk](https://web.archive.org/web/2005/http://www.autodesk.com/techpubs/autocad/acadr14/dxf/slide_file_format_al_u05_b.htm) |
| Release 9 and later | not found | The form below, level 2, which works on all computers | as above, [x-fmt/105](https://pronom.nationalarchives.gov.uk/x-fmt/105) |

## What opens it

| Program | What it does |
|---|---|
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| netpbm sldtoppm | decodes the picture |
| sldtoppm | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Autodesk: Slide file format](https://web.archive.org/web/2005/http://www.autodesk.com/techpubs/autocad/acadr14/dxf/slide_file_format_al_u05_b.htm), archived copy with an example
- [Netpbm: `sldtoppm`](https://netpbm.sourceforge.net/doc/sldtoppm.html)

### More links

- [Overview of slides](http://docs.autodesk.com/ACD/2010/ENU/AutoCAD%202010%20User%20Documentation/index.html?url=WS73099cc142f4875513fb5cd10c4aa30d6b-7fff.htm,topicNumber=d0e396445) (the site refuses automated readers; not checked)

## Samples

- [dexvert samples: autoCADSlide](https://sembiance.com/fileFormatSamples/image/autoCADSlide/)

## Original software

None recorded yet.

## Related formats

- [AutoCAD Slide Library](../a/autocad-slide-library.md): many slides in one file
- [DWG](../d/dwg-autocad-drawing.md): the drawings that slides show

## Technical specification

From Autodesk's description. The header has 31 bytes.

| Offset | Size | Content |
|---|---|---|
| 0 | 17 | `AutoCAD Slide`, `0D 0A 1A 00` |
| 17 | 1 | type, 86 (`56`) |
| 18 | 1 | level, 2 |
| 19 | 4 | width and height, less one |
| 23 | 4 | shape of the screen: width divided by height, times 10,000,000 |
| 27 | 2 | 0 or 2, not important |
| 29 | 2 | the number `1234`, which shows the byte order of the others |

Records follow. Each starts with a 2-byte number whose high byte is the kind.

| Kind | Content |
|---|---|
| `00` to `7F` | a line, with both ends in full |
| `FB` | a line, with both ends as small distances from the last point |
| `FC` | end of the file |
| `FD` | one corner of a filled shape |
| `FE` | a line from the last point |
| `FF` | a new colour |

The point 0,0 is at the bottom left.

## Open questions and notes

- Autodesk's table calls the type byte "56 (decimal)", but its example has `56` in hexadecimal, which is 86.

## Sources

- Date: <https://en.wikipedia.org/wiki/AutoCAD>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/AutoCAD_Slide), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/autoCADSlide.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/autoCADSlide.js)
- [Autodesk: Slide file format](https://web.archive.org/web/2005/http://www.autodesk.com/techpubs/autocad/acadr14/dxf/slide_file_format_al_u05_b.htm), archived copy
- [Netpbm: `sldtoppm`](https://netpbm.sourceforge.net/doc/sldtoppm.html)
- [IANA: image/vnd.sld](https://www.iana.org/assignments/media-types/image/vnd.sld)
