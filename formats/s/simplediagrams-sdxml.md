---
id: simplediagrams-sdxml
name: "SimpleDiagrams sdxml"
also_known_as: []
kinds: ["vector"]
extensions: ["sdxml"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["McQuillen Interactive"]
first_released: "<=2009"
date_basis: "sourced limit: the maker's site"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "second reader"]
---

# SimpleDiagrams sdxml

Diagram of the older versions of SimpleDiagrams, a small drawing program with chalkboard looks. The file is a ZIP archive with the drawing as XML and the pictures that were added to it. Version 5 for macOS uses a new format, [SimpleDiagrams document](../s/simplediagram.md).

## How to recognise it

A ZIP archive with a file `diagram.xml`, which begins with `<sdxml version="`.

## Versions and variants

- From version 1.5 on: `diagram.xml` and `library.xml` in a ZIP archive.
- Before that: one XML file with the root `SimpleDiagram`, which also had the ending `.xml`. Pictures were in it as Base64.

## What opens it

| Program | What it does |
|---|---|
| [SimpleDiagrams](https://www.simplediagrams.com/) | the original program. Version 5 converts old diagrams and keeps the original inside the new file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [DiagramExporter.as](https://github.com/d00n/mint/blob/95c6603273d01b8bc43c26249862d2e597093c80/projects/infrno_whiteboard/src/com/simplediagrams/business/DiagramExporter.as) and [DiagramImporter.as](https://github.com/d00n/mint/blob/95c6603273d01b8bc43c26249862d2e597093c80/projects/infrno_whiteboard/src/com/simplediagrams/business/DiagramImporter.as), writer and reader of the program itself, in a public project that used it.
- [DiagramDelegate.as](https://github.com/d00n/mint/blob/95c6603273d01b8bc43c26249862d2e597093c80/projects/infrno_whiteboard/src/com/simplediagrams/business/DiagramDelegate.as), the code for the archive. In this copy it is switched off.

## Samples

Drawings for the manual of Unity's Input System, the first two with a finished PNG beside them:

- [`InteractionsDiagram.sdxml`](https://github.com/Unity-Technologies/InputSystem/blob/2fdaceac36f14640cfd84705f6a1066ea8fcc1a8/Packages/com.unity.inputsystem/Documentation~/Images/InteractionsDiagram.sdxml) (94,238 bytes)
- [`InputArchitectureLowLevel.sdxml`](https://github.com/Unity-Technologies/InputSystem/blob/2fdaceac36f14640cfd84705f6a1066ea8fcc1a8/Packages/com.unity.inputsystem/Documentation~/Images/InputArchitectureLowLevel.sdxml) (181,624 bytes)
- [`TheConcepts.sdxml`](https://github.com/Unity-Technologies/InputSystem/blob/2fdaceac36f14640cfd84705f6a1066ea8fcc1a8/Docs/Presentation/TheConcepts.sdxml) (32,488 bytes), one of six of a talk

## Original software

SimpleDiagrams (McQuillen Interactive). The [site of 2009](https://web.archive.org/web/2009/http://www.simplediagrams.com/) offers a free and a full version for Mac, Windows and Linux. They need Adobe AIR.

## Related formats

None known.

## Technical specification

The archive holds:

| File | |
|---|---|
| `diagram.xml` | the drawing |
| `library.xml` | list of the user's own shapes and backgrounds that the drawing uses |
| others | the files of these shapes and backgrounds, pictures or SWF |

### diagram.xml

The root `sdxml` holds `version` and `diagrams`. Only the first `diagram` is read. It has `width`, `height`, `name`, `description`, a `background` and `elements`.

| Entry in `background` | |
|---|---|
| `libraryName`, `symbolName` | which background |
| `fillMode` | `clip`, `repeat` or `scale` |
| `tintColor`, `tintAlpha` | colour laid over it |

All elements have an attribute `id` and the entries `x`, `y`, `width`, `height`, `rotation`, `color`, `colorizable`, `depth` and `connectionPoints`. Their own entries:

| Element | |
|---|---|
| `symbol` | `libraryName` and `symbolName` of a shape, with a text, its place and font, and `lineWeight` |
| `image` | `libraryName`, `symbolName`, `styleName` |
| `line` | `startX`, `startY`, `endX`, `endY`, `bendX`, `bendY`, `lineWeight`, `lineStyle`, `startLineStyle`, `endLineStyle`. `fromObject`, `fromPoint`, `toObject`, `toPoint` name the shapes it is fixed to |
| `pencilDrawing` | `linePath` with the path as text, `lineWeight` |
| `textArea` | `text`, `styleName`, font, `textAlign`; from version 1.5.11 also `backgroundColor` and `showTape` |

The shapes of the libraries that come with the program are not in the file. Only their names are.

### The older XML

`SimpleDiagram` holds a `diagram` with `version`, `width` and `height`, and `sdObjects` with `SDSymbol`, `SDLine`, `SDPencilDrawing`, `SDTextArea` and `SDImage`. Place and size are attributes here. `SDImage` holds a PNG as Base64 in `imageData`, or `0`. Before version 1.4 the points of a line counted from the place of the line itself. Version 1.1 had a `styleName` such as `chalkboardStyle` in place of the background.

## Open questions and notes

- To show a diagram, a program needs the drawings of the program's own shapes
- The source code is written in ActionScript

## Sources

- Date: the [maker's site](https://web.archive.org/web/2009/http://www.simplediagrams.com/), archived in 2009, as a limit
- Beginning of the XML: [TrID definitions, S](https://mark0.net/soft-trid-deflist-s.html).
- [DiagramExporter.as](https://github.com/d00n/mint/blob/95c6603273d01b8bc43c26249862d2e597093c80/projects/infrno_whiteboard/src/com/simplediagrams/business/DiagramExporter.as)
- [DiagramImporter.as](https://github.com/d00n/mint/blob/95c6603273d01b8bc43c26249862d2e597093c80/projects/infrno_whiteboard/src/com/simplediagrams/business/DiagramImporter.as)
- [DiagramDelegate.as](https://github.com/d00n/mint/blob/95c6603273d01b8bc43c26249862d2e597093c80/projects/infrno_whiteboard/src/com/simplediagrams/business/DiagramDelegate.as)
