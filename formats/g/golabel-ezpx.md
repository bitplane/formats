---
id: golabel-ezpx
name: "GoLabel label (EZPX)"
also_known_as: ["QLabel", "GoDEX label"]
kinds: ["vector"]
extensions: ["ezpx"]
mime_types: []
platforms: ["Windows"]
developers: ["GoDEX"]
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
needs: ["date"]
---

# GoLabel label (EZPX)

Labels for GoDEX label printers, made with the program GoLabel. The file is XML and holds the text, barcodes and pictures of the label together with the printer settings.

## How to recognise it

The root element is `<PrintJob>`, and its first child is `<QLabelSDKVersion>`.

## Versions and variants

- Files from versions 1.2, 1.3 and 1.5 of the program part called "QLabel SDK" were seen. The newer one has other text types (`WindowText`, `GdiWindowTextBox`) and more attributes
- An older form of the label ends in `.ezp`. It is a binary file, not XML, and begins with `00 00 C8 42` and the text `Ezpl Pro`. TrID saw this in four files

## What opens it

| Program | What it does |
|---|---|
| GoLabel | the original program |
| [rasterezpl](https://github.com/cluo86/rasterezpl/blob/644d99a82aa27fac373932fe304aaf9e04e4cf29/src/rasterezpl/importers.py) | Python tool that prints such labels; reads only the text boxes. Made with AI tools |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TrID: GoLabel document](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/e/ezp-golabel.trid.xml), the first bytes of the older `.ezp` files
- [GoLabel On-line Help](https://totalcomp.com/image/manual_pdf/GoDex-User-Manual.pdf), the user manual. It names the ending but doesn't describe the file
- [importers.py](https://github.com/cluo86/rasterezpl/blob/644d99a82aa27fac373932fe304aaf9e04e4cf29/src/rasterezpl/importers.py) of rasterezpl, with notes on the elements that it uses

## Samples

- [Labels of the WARP charger](https://github.com/Tinkerforge/warp-charger/blob/abe2be210c0ed7702bec1f1ec7dd089c3e7ac867/label)
- [Templates](https://github.com/non-bin/GoLabel-Automator/blob/0f408bedb03c5efad7cafbb07a5997a15fd15adc/templates) of GoLabel-Automator

## Original software

GoLabel, for Windows.

## Related formats

- [ZPL](../z/zebra-programming-language.md), a printer language for labels
- [Avery label designs](../a/avery-label-design.md)

## Technical specification

This was read from eight example files and compared with the reader above.

| Element | Content |
|---|---|
| `QLabelSDKVersion` | version |
| `Label` | the design: formats of variables, then `qlabel` with the shapes, then settings for a database |
| `Setup` | size and printer settings |
| `PrinterModel`, `PrinterLanguage` and others | the printer, its connection and its language (`EZPL`) |

**Setup** has the attributes `LabelWidth`, `LabelLength` and `GapLength` (the space between two labels), in the unit given by the element `UnitType` (`Mm` in the example), and also speed, darkness and number of copies. The element `Dpi` has the resolution of the printer. `Layout` says how many labels are side by side.

**Shapes.** Each is a `GraphicShape` with its type in `xsi:type`. Types seen are `Text`, `WindowText`, `GdiWindowTextBox`, `BarCode`, `QRCode`, `DataMatrix` and `Image`; the reader also knows `WindowTextBox`. All have:

- `X` and `Y`, the place in printer dots, from the top left corner
- `Direction`, such as `Angle0` or `Angle180`
- `BoundRect`, the box around the shape, also in dots. When a text box is turned by 180 degrees, `X` and `Y` are its bottom right corner, according to the reader
- `Data`, the content, and `DispData`, the text shown in the editor

The text types give the font in `FontCmd`, as name and size in points. Barcodes have `Symbology`, `Height` and the width of the bars. A picture is inside the file as `BitmapCmd`: a [BMP](../b/bmp.md) file written in Base64, or a [PNG](../p/png.md) file in the newest example.

**Values from a database.** `^F00`, `^F01` and so on in `Data` stand for the columns of the data source, counted from 0. The path of the source is in `DataBaseFilePath`.

## Open questions and notes

- Lines, boxes and circles were not in the example files
- The files can hold a user name and password for the database
- One of the templates, `stockTag_large`, contains `&#x0;`. XML forbids this, so a strict XML parser refuses the file

## Sources

- Date: no source
- [GoLabel On-line Help](https://totalcomp.com/image/manual_pdf/GoDex-User-Manual.pdf)
- [importers.py](https://github.com/cluo86/rasterezpl/blob/644d99a82aa27fac373932fe304aaf9e04e4cf29/src/rasterezpl/importers.py)
- [TrID: GoLabel document](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/e/ezp-golabel.trid.xml)
