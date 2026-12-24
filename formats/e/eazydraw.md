---
id: eazydraw
name: "EazyDraw drawing"
also_known_as: ["EazyDraw Mobile Friendly format"]
kinds: ["vector"]
extensions: ["ezdraw", "ezdrawlibb", "ezdjson"]
mime_types: []
platforms: ["Mac OS X"]
developers: ["Dekorra Optics"]
first_released: "<=2004"
date_basis: "sourced limit: the oldest entry in the maker's list of changes is of December 2004"
registry_ids:
  just_solve: ""
  pronom: ["fmt/981"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "second reader"]
---

# EazyDraw drawing

EazyDraw is a drawing program for the Mac. Its drawings are property lists: named values in Apple's XML form, in a binary form or, in the newest versions, in JSON.

## How to recognise it

The XML form is an Apple property list whose first keys are `AAAA_CurrentOSVersion` (in older files `AAAA_CurrentOSXVersion`), `AAAA_DKDDocumentVersion` and `AAAA_EazyDrawVersion`.

TrID gives for binary libraries (`.ezdrawlibb`) the start of Apple's older object archives, `04 0B` and the text `streamtyped`.

## Versions and variants

- **XML text**, called "Graphic" by the program. The maker advises this one for archives
- **Binary**, smaller and quicker
- **Bundle**, a folder with one drawing file for each layer and one more file for the window. Version 11 no longer opens it
- **JSON** (`.ezdjson`), in UTF-8, new in version 11 and the usual form since version 12.11. It comes in two kinds: "optimized", where objects share styles and colours, and "flat", where each object has its own. With version 11 the maker said that the XML and binary forms would be phased out from 2024 on; version 12.11 still reads and writes them
- **2001v0** and **Mobile Friendly**: the program's names for the older and the newer set of keys. The newer one came with version 8.7.3 in July 2018

## What opens it

| Program | What it does |
|---|---|
| [EazyDraw](https://www.eazydraw.com/) | the program itself, for macOS; the maker's page also speaks of a free reader |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [EazyDraw Data Format](https://www.eazydraw.com/fileFormat.htm), the maker's page on the three older forms. It says what they are for, and gives no list of keys
- [What's new](https://www.eazydraw.com/whatsNew.htm), the list of changes since 2004, with the notes on the newer formats

## Samples

- [fleches.ezdraw](https://github.com/nathan-ed/complementsMER/blob/ed1d595238be27a2a939e4ce3fe4c2d4cd97dfdc/10e/media/FA-30/fleches.ezdraw), some arrows, version 11.6.3
- [wiring3.ezdraw](https://github.com/petercorke/bdsim/blob/6effc9fd7fe84d4aaea9403aa24eab601663d0d8/docs/figs/wiring3.ezdraw), a block diagram, version 12.3.6
- [mask_params.ezdraw](https://github.com/cytan299/tribahtinov/blob/089a50b0be766126a4fb5ab7c8c7b6e330c607ab/pics/mask_params.ezdraw), a drawing with a picture, version 6.8.2

## Original software

- EazyDraw for Mac OS X

## Related formats

- [Scalable Vector Graphics](../s/scalable-vector-graphics.md): the program imports and exports it, and writes its own paths in the same way.

## Technical specification

This was read from the three XML examples above. The maker calls the format open but does not describe the keys, so the meaning is taken from their names.

Every value, also a number, is stored as a string; yes and no are `YES` and `NO`. The upper level has these parts, among others:

| Key | What it holds |
|---|---|
| `AAAA_DKDDocumentVersion` | version of the format, such as `9.0.0 : Mobile Friendly` |
| `AAA_DKDQuicklookData` | a small preview, in PDF |
| `ArchiveMatchStore` | styles, fonts, arrows and other things shared by many objects |
| `DKDLayersList` | the layers with their objects |
| `DKDPrintInfo`, `DKDPagesSpec` | paper and pages |
| `DKDGrids`, `DKDWindowState` | working aids and the window |

**Layers** have `LayerName`, `LayerState`, `LayerLock`, a scale with units and origin, and `GraphicsList`, the list of objects.

**Objects** have a `Class` such as `DKDLine`, `DKDBezier`, `DKDRectangle`, `DKDCenterText`, `DKDTextArea` or `DKDImage`, and a `GraphicID` of eight hex digits. `Bounds` is a text with two pairs of numbers in braces, `{x, y}` and `{width, height}`, and one more pair of braces around both. Lines and curves have an `SVGPath`, for example `M288,432 L288,360`. Texts have an `AttributedText` with the string and its attributes.

**Shared things.** `ArchiveMatchStore` has one table for each kind: `DKDGraphicStyle`, `DKDArrow`, `DKDDashPattern`, `DKDParagraph`, `DKDFont`, `DKDTextAttributes`, `DKDDataArchive` for pictures, and more. A table has 16 bins, and an entry lies in a bin with the number `BinIndex`. An object names its entry with one number, for example `GraphicStyle` 24. In the examples this number is the bin plus 16 times the place in the bin: the styles 8, 24 and 40 are the first, second and third in bin 8. This rule is a conclusion from the examples.

**Styles** say whether the shape is filled and has a line, give the line width, cap, join and miter limit, the winding rule, and the colours as red, green, blue and opacity from 0 to 1.

## Open questions and notes

- The binary, bundle and JSON forms were not seen.

## Sources

- [EazyDraw Data Format](https://www.eazydraw.com/fileFormat.htm)
- [What's new](https://www.eazydraw.com/whatsNew.htm)
