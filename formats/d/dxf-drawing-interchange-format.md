---
id: dxf-drawing-interchange-format
name: "DXF (Drawing Interchange Format)"
also_known_as: []
kinds: ["vector"]
extensions: ["dxf"]
mime_types: ["image/vnd.dxf"]
platforms: ["DOS", "Windows", "macOS", "Unix"]
developers: ["Autodesk"]
first_released: "1982"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# DXF (Drawing Interchange Format)

DXF is Autodesk's published format for exchanging CAD drawings between AutoCAD and other programs. It is usually a text file.

## How to recognise it

Extension `.dxf`. Text files usually start with a line containing `0`, then `SECTION`; a comment (`999`) can come first. Binary files start with `AutoCAD Binary DXF`, then `0D 0A 1A 00`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| text | December 1982 | came with AutoCAD 1.0 | [Wikipedia: AutoCAD DXF](https://en.wikipedia.org/wiki/AutoCAD_DXF) |
| binary | October 1988 | added in AutoCAD release 10; 20 to 30% smaller | [Wikipedia: AutoCAD DXF](https://en.wikipedia.org/wiki/AutoCAD_DXF), Encyclopedia of Graphics File Formats |

The contents follow the AutoCAD versions; see [DWG (AutoCAD Drawing)](../d/dwg-autocad-drawing.md). The variable `$ACADVER` at the start of the file tells which one it is.

| `$ACADVER` | AutoCAD | ezdxf | LibreCAD writes |
|---|---|---|---|
| `AC1009` | R12 | reads and writes; older ones become R12 | yes |
| `AC1012`, `AC1014` | R13, R14 | reads, and turns them into R2000 | R14 |
| `AC1015` | R2000 | reads and writes | yes |
| `AC1018`, `AC1021` | R2004, R2007 | reads and writes | yes; R2007 unless told otherwise |
| `AC1024`, `AC1027`, `AC1032` | R2010, R2013, R2018 | reads and writes | yes |

From [ezdxf](https://ezdxf.readthedocs.io/en/stable/introduction.html) and [LibreCAD](https://raw.githubusercontent.com/LibreCAD/LibreCAD/master/README.md). The free edition of QCAD reads and writes R2000 only ([QCAD](https://www.qcad.org/en/features/)).

## What opens it

| Program | What it does |
|---|---|
| ezdxf (Python, MIT) | specialist library: reads, changes and writes |
| GNU LibreDWG | converts to and from DWG |
| GDAL DXF vector driver | reads and writes |
| LibreCAD | reads and writes |
| QCAD (Community Edition) | reads and writes R2000 only |
| FreeCAD | reads and writes, 2D shapes only ([wiki](https://wiki.freecad.org/Import_Export)) |
| Inkscape | writes ([feature list](https://inkscape.org/about/features/)) |
| XnView | needs a closed or Windows-only part |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: AutoCAD DXF](https://en.wikipedia.org/wiki/AutoCAD_DXF), with links to Autodesk's reference for each version
- [AutoCAD DXF File Format Summary](https://www.fileformat.info/format/dxf/egff.htm), Encyclopedia of Graphics File Formats
- What old programs did with it: the manuals or notes of [CADKEY](https://discmaster.textfiles.com/view/30131/13.iso/p/p069/4.img/DXF.LIF/ALCADMY.DOC) (1992), [DynaCADD](https://archive.org/details/DynaCADD_1992_Ditek_International) (1992) and [GFA Draft](https://archive.org/details/gfa-draft-plus-manual-3.13-1990) (1990) say which objects they kept, changed or dropped
- [DXF.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FAUTODXF%2FDXF.TXT): chapter 11 of the manual of AutoCAD Release 12, 1992, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [DiscMaster](https://discmaster.textfiles.com/search?extension=.dxf): at least 200 files; its search stops there

## Original software

- AutoCAD, Autodesk, commercial; reads and writes

## Related formats

- [DWG (AutoCAD Drawing)](../d/dwg-autocad-drawing.md): AutoCAD's own format
- [DXB (Drawing Interchange Binary)](../d/dxb-drawing-interchange-binary.md): a reduced binary form

## Technical specification

A list of pairs: a number called the group code, which says what kind of value follows, and the value. In text files each is on its own line. In binary files the code is one byte and the value a 2-byte integer, an 8-byte floating-point number or a string ending in zero. The pairs make up sections, for settings, tables, blocks and drawing objects.

### Paper

A drawing can have paper beside the model. What's on it has a 67 of 1. `$TILEMODE` in the header is 0 if the paper was open when it was saved, and 1 if the model was.

A window on the model is a `VIEWPORT` on the paper, with its centre (10, 20), width (40) and height (41). The one whose 69 is 1 is the paper itself. What it shows is written in two ways:

| | R11 and R12 | from R13 |
|---|---|---|
| where | after 1001 `ACAD` and 1000 `MVIEW` | in the object |
| what's looked at | first 1010 | 17 |
| direction to the eye | second 1010 | 16 |
| twist | first 1040, **in radians** | 51, in degrees |
| height of the part that shows | second 1040 | 45 |
| its middle, as it's seen | third and fourth 1040 | 12, 22 |

The scale is the height on the paper over the height of the part that shows. FelixCAD 3.1 showed files that were made from this table just as they should be, turned and twisted ones too.

R12 has one paper, and `$PLIMMIN` and `$PLIMMAX` are its corners. From R2000 on there can be many. Each is a `LAYOUT` in the section `OBJECTS`, with its name (1), its place among the tabs (71), its corners (10 and 11), the size of the paper in millimetres (44, 45) and the number of its block (330, after `AcDbLayout`). What's on the one that was open last is with the other objects, and what's on the others is in blocks called `*Paper_Space0` and so on.

TurboCAD 4 writes the middle and height of what a window shows, but on its own screen it puts that in the lower left corner of the window. So its DXF doesn't look the same as its drawing.

## Open questions and notes

What old programs could read, from a [translator made for CADKEY](https://discmaster.textfiles.com/view/30131/13.iso/p/p069/4.img/DXF.LIF/ALCADMY.DOC) in 1992:

| DXF for | What changed for other programs |
|---|---|
| before AutoCAD 2.5 | 2D only, and no polylines |
| AutoCAD 2.5 | polylines |
| AutoCAD 2.6 and 9 | dimensions as objects, 3D lines and faces |
| AutoCAD 10 and 11 | 3D polylines, and objects in any plane |

The same document warns that most programs of the time stop at a third coordinate.

## Sources

- Date: <https://en.wikipedia.org/wiki/AutoCAD_DXF>
- <https://gdal.org/en/stable/drivers/vector/dxf.html>
- <https://raw.githubusercontent.com/LibreCAD/LibreCAD/master/README.md>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 54
- [Wikipedia: AutoCAD DXF](https://en.wikipedia.org/wiki/AutoCAD_DXF)
- [Encyclopedia of Graphics File Formats: DXF](https://www.fileformat.info/format/dxf/egff.htm)
- [ezdxf](https://ezdxf.readthedocs.io/en/stable/introduction.html)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (AutoCAD Drawing eXchange Format)
- [IANA: image/vnd.dxf](https://www.iana.org/assignments/media-types/image/vnd.dxf)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
