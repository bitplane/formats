---
id: kpresenter-kpr
name: "KPresenter presentation"
also_known_as: ["KPR", "KPT"]
kinds: ["document, catalogue or container", "vector"]
extensions: ["kpr", "kpt"]
mime_types: ["application/x-kpresenter"]
platforms: ["Unix", "Linux"]
developers: ["KDE"]
first_released: "<=2000"
date_basis: "first release of KOffice, 23 October 2000"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# KPresenter presentation

Slides of KPresenter, the presentation program of KOffice. It used this format until KOffice changed to OpenDocument. The program is now called Calligra Stage.

## How to recognise it

A ZIP file, or a gzipped tar file in older versions. The main part is `maindoc.xml`, with the root element `DOC` and the type `application/x-kpresenter`. For the gzip kind [TrID](https://mark0.net/soft-trid-deflist-k.html) lists `1F 8B 08 08` and, from byte 10, the text `KOffice application/x-kpresent`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| KPresenter | made and opened the files |
| Calligra Stage | converts them to OpenDocument |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The document type definition](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/kpresenter/dtd/kpresenter.dtd) and [the lists of numbers](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/kpresenter/global.h) in the source of KOffice 1.6.3
- [The converter to OpenDocument](https://github.com/KDE/calligra/blob/2a72ff6dea5d8666272c98a40d0a4672cf40d5b3/filters/stage/kpr2odf/Filterkpr2odf.cpp) in Calligra

## Samples

None recorded yet.

## Original software

- [Wikipedia: Calligra Stage](https://en.wikipedia.org/wiki/Calligra_Stage)
- [Wikipedia: KOffice](https://en.wikipedia.org/wiki/KOffice)

## Related formats

- [OpenDocument Drawing](../o/opendocument-drawing.md): a member of the family of formats that came after it

## Technical specification

From the document type definition of KOffice 1.6.3 and the converter in Calligra.

**Parts.** `maindoc.xml` has the slides. `documentinfo.xml` has the author and title. `preview.png` is a small picture. Pictures and sounds are files of their own.

**Main elements of `maindoc.xml`**

| Element | Contents |
|---|---|
| `PAPER` | page size `ptWidth`, `ptHeight` in points; `orientation` 0 landscape, 1 portrait; the borders in `PAPERBORDERS` |
| `BACKGROUND` | one `PAGE` for each slide |
| `OBJECTS` | all objects of all slides |
| `PICTURES`, `CLIPARTS`, `SOUNDS` | one `KEY` for each file: date, time, `filename`, and `name`, its path in the store |

**Slides.** All slides lie below each other on one long sheet. Positions are in points from the top left of the first slide. The slide number is y divided by the height of the paper.

| Element of `PAGE` | Values |
|---|---|
| `BACKTYPE` | 0 colour, 1 picture, 2 clip art, 3 brush |
| `BACKVIEW` | 0 zoomed, 1 centred, 2 tiled |
| `BACKCOLOR1`, `BACKCOLOR2`, `BCTYPE` | the colours and the kind of gradient |
| `BACKPICTUREKEY` | the picture |
| `PGEFFECT` | change to the next slide |

**Objects.** Each is an `OBJECT` element with a `type`:

| Type | Object | Type | Object |
|---|---|---|---|
| 0 | picture | 9 | embedded part |
| 1 | line | 10 | group |
| 2 | rectangle | 11 | freehand line |
| 3 | ellipse | 12 | polyline |
| 4 | text | 13 | quadratic Bézier curve |
| 5 | automatic form | 14 | cubic Bézier curve |
| 6 | clip art | 15 | polygon |
| 8 | pie | 16 | closed line |

| Element of `OBJECT` | Contents |
|---|---|
| `ORIG`, `SIZE` | place and size |
| `ANGLE` | rotation in degrees |
| `PEN`, `BRUSH` | line and fill |
| `FILLTYPE`, `GRADIENT` | use of a gradient |
| `RNDS` | round corners |
| `LINETYPE` | 0 horizontal, 1 vertical, 2 from top left to bottom right, 3 from bottom left to top right |
| `LINEBEGIN`, `LINEEND` | 0 plain, 1 arrow, 2 square, 3 circle, 4 line arrow, 5 dimension line, 6 double arrow, 7 double line arrow |
| `PIETYPE` | 0 pie, 1 arc, 2 chord; the pie angles are in 1/16 degree |
| `POINTS` | `Point` elements with `point_x` and `point_y` |
| `SHADOW` | with a direction, 1 to 8 |
| `TEXTOBJ` | paragraphs `P` with `TEXT` parts |
| `PICTURESETTINGS` | mirroring and colour changes |
| `EFFECTS`, `PRESNUM` | animation and its order |

## Open questions and notes

None recorded yet.

## Sources

- [The document type definition](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/kpresenter/dtd/kpresenter.dtd)
- [the lists of numbers](https://github.com/KDE/koffice/blob/963f9d243673337651c1b402360322d2519e47f0/kpresenter/global.h)
- [The converter to OpenDocument](https://github.com/KDE/calligra/blob/2a72ff6dea5d8666272c98a40d0a4672cf40d5b3/filters/stage/kpr2odf/Filterkpr2odf.cpp)
