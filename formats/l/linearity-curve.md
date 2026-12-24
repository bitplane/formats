---
id: linearity-curve
name: "Linearity Curve"
also_known_as: ["Vectornator"]
kinds: ["vector"]
extensions: ["curve", "vectornator"]
mime_types: []
platforms: ["macOS", "iOS"]
developers: ["Linearity"]
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "second reader"]
---

# Linearity Curve

Drawing of Linearity Curve, a drawing program for Mac, iPad and iPhone. It was called Vectornator before. The file is a ZIP archive with JSON, and the way the JSON is built has changed several times.

## How to recognise it

A ZIP archive with a file `Manifest.json`. Beside it lie `Document.json` and one JSON file for each artboard, named after a random number.

## Versions and variants

The manifest has a `fileFormatVersion`. These numbers are known from a reader:

| Format | Program | |
|---|---|---|
| 2 | not known | |
| 7 | 4.9.0 | |
| 8 | 4.10.4 | |
| 14, 16 | 4.13.4, 4.13.5 | |
| 19 | 4.13.6, and 5.0 | |
| 21 | 5.1.1, 5.1.2 | new way of building the file: lists and numbers instead of nested objects |
| 40 | 5.13.0 | pictures with a crop |
| 44 | 5.18 | fill and line move into the path |
| 51 | 6.1.0 | line and fill move again |

The change to lists comes with version 5.1.0 of the program.

## What opens it

| Program | What it does |
|---|---|
| [extension-curve](https://github.com/ulyssas/extension-curve) | open source; import extension for Inkscape. Text on a path is not supported |
| Linearity Curve | the original program. It saves in this format when files are kept on the device |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [extract.py](https://github.com/ulyssas/extension-curve/blob/ed915c488adea6e44b43613d4f477a19dcc98ea6/inkvn/reader/extract.py), [decode.py](https://github.com/ulyssas/extension-curve/blob/ed915c488adea6e44b43613d4f477a19dcc98ea6/inkvn/reader/decode.py), [read.py](https://github.com/ulyssas/extension-curve/blob/ed915c488adea6e44b43613d4f477a19dcc98ea6/inkvn/reader/read.py), [text.py](https://github.com/ulyssas/extension-curve/blob/ed915c488adea6e44b43613d4f477a19dcc98ea6/inkvn/reader/text.py) and [const.py](https://github.com/ulyssas/extension-curve/blob/ed915c488adea6e44b43613d4f477a19dcc98ea6/inkvn/const.py), reader of the Inkscape extension.
- [VectornatorInspection](https://github.com/ulyssas/VectornatorInspection/blob/00c42af26cc6ad458797f9e356d9269480992e8b/README.md), the same author's older converter to SVG, by his own words made with much AI code.
- [Local files](https://www.linearity.io/academy/curve/mac/user-guide/share-and-export/local-files-mac/), a page of the maker for users.

## Samples

None recorded yet.

## Original software

Linearity Curve, before that Vectornator (Linearity).

## Related formats

None known.

## Technical specification

The parts may lie in a folder inside the archive. The reader has also met archives that hold a second `.vectornator` file with the drawing in it.

| File | |
|---|---|
| `Manifest.json` | `fileFormatVersion`, `documentJSONFilename` (the name of the next file, `Document.json` if missing) |
| `Document.json` | `appVersion`; `drawing` with `settings.units` and `artboardPaths`, the names of the artboards |
| artboards | JSON, one file each |
| `….dat` | the pictures in the drawing |

### Up to version 5.0

The objects are nested. An artboard has `layers`, a layer has `elements`, and an element holds its group, picture, path or text directly.

### From version 5.1.0

The file of an artboard has long lists, one for each kind of thing. The objects point at each other with the position in a list, counted from 0:

| Entry | List |
|---|---|
| `layerIds` | `layers` |
| `elementIds` | `elements` |
| `localTransformId` | `localTransforms` |
| `group` | `groups` |
| `image`, `abstractImage` | `images`, `abstractImages` |
| `stylable` | `stylables` |
| `abstractPath`, `path`, `compoundPath` | `abstractPaths`, `paths`, `compoundPaths` |
| `geometryId`, `subpathIds` | `pathGeometries` |
| `abstractText`, `text` | `abstractTexts`, `texts` |
| `textId` | `styledTexts` |
| `fillId` | `fills` |
| `strokeStyleId` | `pathStrokeStyles`, or `strokeStyles` |

What an element is stands in `subElement` as `{"path": {"_0": 5}}`: kind and position in the list.

### The objects

| Object | |
|---|---|
| artboard | title, `frame` with x, y, width and height, and a fill for the background |
| layer | `name`, `opacity`, `isVisible`, `isLocked`, `isExpanded` |
| element | `name`, `blur`, `opacity`, `blendMode`, `isHidden`, `isLocked`, and a transformation |
| transformation | `rotation` in radians, `scale` and `translation` with x and y, `shear` |
| path | `closed` and `nodes`. A node has `anchorPoint`, `inPoint` and `outPoint`, a `cornerRadius` and a `nodeType` |
| line | colour, width, dashes, arrows at both ends, `cap` (0 butt, 1 round, 2 square), `join` (0 mitre, 1 round, 2 bevel), `position` (-1 inside, 0 centre, 1 outside) |
| fill | a colour, or a gradient with `stops` (`color`, `ratio`), type 0 linear or 1 radial, and its start and end |
| colour | `rgba` or `hsba`, each part from 0 to 1 |

Ways of mixing in `blendMode`:

| Number | |
|---|---|
| 0 to 5 | normal, multiply, screen, overlay, darken, lighten |
| 10, 11 | difference, exclusion |
| 12 to 15 | hue, saturation, colour, luminosity |

### Text

In the old form the text is a list of properties of Apple's `NSKeyedArchiver`, packed as Base64 in `attributedText`. In the new form an entry of `styledTexts` has the `string`, and for each property a list of `values` with an `upperBound`: the value holds up to that character, not including it. The numbers for left and right alignment are swapped between the two forms.

## Open questions and notes

- The layout rests on the work of one author. Linearity has not published a description that was found
- The reader looks for the names of its JSON files anywhere in the archive, because their folder differs

## Sources

- Date: no source
- [extract.py](https://github.com/ulyssas/extension-curve/blob/ed915c488adea6e44b43613d4f477a19dcc98ea6/inkvn/reader/extract.py)
- [decode.py](https://github.com/ulyssas/extension-curve/blob/ed915c488adea6e44b43613d4f477a19dcc98ea6/inkvn/reader/decode.py)
- [read.py](https://github.com/ulyssas/extension-curve/blob/ed915c488adea6e44b43613d4f477a19dcc98ea6/inkvn/reader/read.py)
- [text.py](https://github.com/ulyssas/extension-curve/blob/ed915c488adea6e44b43613d4f477a19dcc98ea6/inkvn/reader/text.py)
- [const.py](https://github.com/ulyssas/extension-curve/blob/ed915c488adea6e44b43613d4f477a19dcc98ea6/inkvn/const.py)
- [VectornatorInspection](https://github.com/ulyssas/VectornatorInspection/blob/00c42af26cc6ad458797f9e356d9269480992e8b/README.md)
- [Local files](https://www.linearity.io/academy/curve/mac/user-guide/share-and-export/local-files-mac/)
