---
id: starview-metafile
name: "StarView Metafile"
also_known_as: ["SVM", "SVM1", "SVM2"]
kinds: ["raster and vector"]
extensions: ["svm"]
mime_types: []
platforms: []
developers: ["Star Division"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["starViewMetafile"]
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# StarView Metafile

Drawings as a list of steps, from StarOffice and its successors OpenOffice and LibreOffice. These programs also put one next to every embedded object in a document, as a stand-in picture. StarView was the library that StarOffice was built with.

## How to recognise it

| Beginning | Kind |
|---|---|
| `VCLMTF` (`56 43 4C 4D 54 46`) | the current kind |
| `SVGDI` | the older kind |

## Versions and variants

The older kind is called SVM1 and the newer one SVM2 in LibreOffice's source.

## What opens it

| Program | What it does |
|---|---|
| LibreOffice | reads both kinds |
| Calligra (open source) | has a library for the newer kind |
| [jOpenDocument](https://jopendocument.org/docs/org/jopendocument/io/svm/SVMReader.html) (Java) | has a reader, called unfinished by its makers |
| pstoedit (open source) | writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [StarView Metafile Specification](https://raw.githubusercontent.com/KDE/calligra/master/libs/vectorimage/libsvm/SPEC), by Inge Wallin and Pierre Ducroquet of Calligra. They found no official one and worked from LibreOffice's source.

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [Windows Metafile](../w/windows-metafile.md): the same idea in Windows
- [OpenDocument Drawing](../o/opendocument-drawing.md)

## Technical specification

After `VCLMTF` comes a header and then the number of steps that the header gives. The header and every step begin with a version number and the size of what follows, so a reader can pass over steps that it doesn't know. The steps have numbers: 102 draws a line, 103 a rectangle, 110 a polygon, 112 a text, 116 to 121 pixel pictures, 125 a colour gradient, 132 to 135 set colours.

## Open questions and notes

None recorded yet.

## Sources

- <https://raw.githubusercontent.com/KDE/calligra/master/libs/vectorimage/libsvm/SPEC>
- [LibreOffice: SvmConverter](https://docs.libreoffice.org/vcl/html/SvmConverter_8hxx.html), for the older kind
- [TrID definitions](https://mark0.net/soft-trid-e.html): `StarView Metafile`, `StarView Metafile (old)`
- Date: no source
