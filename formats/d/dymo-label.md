---
id: dymo-label
name: "DYMO label (LABEL, DYMO)"
also_known_as: ["DYMO Label Software label"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["label", "dymo"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["DYMO"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# DYMO label (LABEL, DYMO)

Layouts for DYMO label printers, with text, bar codes and pictures at fixed places.

## How to recognise it

- `.label` is XML. The example that was seen has the root `DieCutLabel` with `Version="8.0"` and `Units="twips"`.
- No mark was found in an opened source for `.dymo`.

## Versions and variants

- `.label` comes from DYMO Label Software. `.dymo` is listed as a label ending too.

## What opens it

| Program | What it does |
|---|---|
| dymojs | open source; prints such a label or turns it into a PNG picture |
| DYMO Label Software (closed) | the original program |

## Documentation

- [dymojs](https://github.com/dsandor/dymojs/blob/a853b8905200cb1458ce41c9806dae6b9e0cfe39/README.md): shows a whole label file

## Samples

- The page of [dymojs](https://github.com/dsandor/dymojs/blob/a853b8905200cb1458ce41c9806dae6b9e0cfe39/README.md) has a full label as text

## Original software

- [DYMO Label Software 4.2.1](https://archive.org/details/dymo-label-software-v4.2.1-win-95-nt), 2001, for Windows 95 and NT
- [DYMO Label Software 5.0.5, 6.1.1 and 7.2](https://archive.org/details/dymo-label-software-v7.2-mac-os), for Mac OS 8.6 to 9 and Mac OS X; with the kit for programmers
- [DYMO Label Software 8.3](https://archive.org/details/dymo-label-software-v-8.3)

None of them was opened for this page.

## Related formats

- [Avery Label Pro and DesignPro](../a/avery-label-design.md) and [BarTender document](../b/bartender-label.md) are labels of other programs

## Technical specification

- `PaperOrientation`, `Id` and `PaperName` choose the label. `DrawCommands` gives its outline.
- Each `ObjectInfo` holds an object, such as `TextObject`, and its `Bounds` (X, Y, width, height).
- Sizes are in twips, 1/1440 inch. Colours have the attributes `Alpha`, `Red`, `Green` and `Blue`.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [dymojs](https://github.com/dsandor/dymojs/blob/a853b8905200cb1458ce41c9806dae6b9e0cfe39/README.md)
