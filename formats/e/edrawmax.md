---
id: edrawmax
name: "EdrawMax diagram"
also_known_as: ["EDDX", "EDX", "EdrawMind"]
kinds: ["vector"]
extensions: ["eddx", "edx"]
mime_types: []
platforms: []
developers: ["Edraw"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "documentation"]
---

# EdrawMax diagram

Diagrams, flowcharts and mind maps made with EdrawMax. The present form, EDDX, is a ZIP file with XML inside, in the style of the newer Microsoft Office files. Shapes and connections are kept with formulas, as in [Visio](../v/visio.md). An older form, EDX, is a single XML file.

## How to recognise it

EDDX starts with the ZIP signature `PK 03 04` and has `document.xml`, `pages/page1.xml`, `theme.xml` and `thumbnail.jpeg` inside.

EDX starts with `<?xml version="1.0" encoding="` and is told from other XML files only by the words in it, such as `ShapeFormat`, `Geometries` and `ConLineJumpStyle`.

## Versions and variants

- **EDDX**: the ZIP form, described below
- **EDX**: one XML file. TrID knows it from the names inside, many of which (`ShapeFormat`, `Geometries`, `ExtendMode`, `LineFormat`) are also in EDDX. No example or description of it was found
- Mind maps have shapes of their own types in the same file; EdrawMind writes EDDX too
- Files ending in `.eddxd` or `.eddx.html` are something else, according to one of the tools below

## What opens it

| Program | What it does |
|---|---|
| EdrawMax | the original program |
| [Eddx2JSON](https://github.com/SuxLeing/Eddx2JSON/blob/4737ee2a25600759ecc0edb03afcec7b2432cb15/eddx2json.py) | Python script; turns a mind map into JSON, text and levels only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [eddx-format.md](https://github.com/Swift2025/edrawmax-diagrams-skill/blob/5d7f75811644055de7fc275c155896ca83082cba/references/eddx-format.md), in Arabic, worked out from files of EdrawMax 15.2. It is part of a set of instructions for AI tools, with [a script that lists the content](https://github.com/Swift2025/edrawmax-diagrams-skill/blob/5d7f75811644055de7fc275c155896ca83082cba/scripts/eddx_inspect.py) and [one that writes files](https://github.com/Swift2025/edrawmax-diagrams-skill/blob/5d7f75811644055de7fc275c155896ca83082cba/scripts/eddx_gen.py)
- [eddx2json.py](https://github.com/SuxLeing/Eddx2JSON/blob/4737ee2a25600759ecc0edb03afcec7b2432cb15/eddx2json.py), an independent reader for mind maps
- [SKILL.md](https://github.com/shaowen310/skills/blob/f8533fd117d8ed24f296b7d15e72c28e1d2c2fa4/eddx-translate/SKILL.md), instructions for an AI tool that translates the text in EDDX files
- [parse.rs](https://github.com/Treboroliver/rdrawcraft/blob/9bc3ea6895b62a1c28272e467f370bab77df064e/crates/eddx/src/parse.rs), a reader in Rust from a project made with AI tools. It guesses at many names and disagrees with the description above; see the notes
- [Edraw Max 7.9, guide in French](https://archive.org/details/manualzilla-id-6380415): names `.edx` and `.eddx` as the two project files that can be edited again, and says that only `.eddx` can hold attached files

## Samples

- [Templates](https://github.com/Swift2025/edrawmax-diagrams-skill/blob/5d7f75811644055de7fc275c155896ca83082cba/assets/templates) that belong to the first description

## Original software

EdrawMax and EdrawMind.

## Related formats

- [Visio](../v/visio.md), which has the same idea of cells with a value and a formula
- [draw.io](../d/drawio-diagram.md)

## Technical specification

This describes EDDX, from the files listed above. The XML is UTF-8.

| File | Content |
|---|---|
| `document.xml` | settings, number of pages, dates and symbol libraries in use |
| `pages/page1.xml`, `page2.xml`, ... | everything on one page |
| `rels/_rels.xml`, `rels/page1_rels.xml` | relations; the one for the page is usually empty |
| `theme.xml` | colours and fonts of the theme |
| `templates.xml` | a single element, `Templates`, with the attribute `UseAiFlags` |
| `thumbnail.jpeg` | preview |

**Values and formulas.** Most elements have an attribute `V` with the stored value, and many also `F` with a formula. The program works the formulas out again when it opens the file. The functions seen are `GUARD`, `HYP`, `PNTX`, `PNTY`, `PARPNT`, `LOCPNT`, `MIN`, `MAX` and `IF`.

**Page.** The elements come in this order: `PageProps` (width and height), `Layout`, `OrgFieldDisplay`, `OrgFields`, `FillFormat`, `BGFromTheme`, `PrintSetup`, `Layers`, `Theme`, `MMTheme`, the shapes, and last `Connects`. Lengths are in pixels at 96 to the inch: a landscape A4 page is 1122.52 by 793.701. The origin is the top left corner and y grows downwards.

**Shape.** `<Shape>` has the attributes `Type`, `ID`, `Layer`, `NameU` and `Name`. The types seen are `Shape`, `Group`, `Rectangle`, `Container` and `ConnectLine`, and in mind maps `MainIdea`, `MainTopic`, `SubTopic` and `Floating`. Inside are:

| Element | Content |
|---|---|
| `Transform` | place on the page: `GPinX`, `GPinY` is the point where the shape is pinned to the page, `LocPinX`, `LocPinY` the same point counted inside the shape (usually its middle); also size and `FlipX`, `FlipY` |
| `CPoints` | points where lines can be attached |
| `ShapeFormat` | fill, line and shadow |
| `Texts` | text blocks |
| `Geometries` | outline, made of `MoveTo`, `LineTo` and `CurveTo` |

A point of the shape is at `GPinX` + (x − `LocPinX`) on the page; with `FlipX` = 1 it is at `GPinX` + (`LocPinX` − x).

**Text.** Each `Text` has a `TextBlock` with a `Character` element (font family, size, colour) and the text itself in `<pp>` (paragraph) and `<tp>` (piece). `ExtendMode` is 512 for the text of a shape and 2 for the text of a line.

**Lines between shapes.** A `ConnectLine` has the end points `BeginX`, `BeginY`, `EndX` and `EndY`, with formulas that point to a connection point such as `Shape104.CPoints.X1`. Its outline is counted from its own first point. In `Connects`, one `Connect` element for each attached end gives `FromShape`, `FromPart` (9 is the begin, 12 the end), `ToShape` and `ToPart` (100 plus the connection point).

**Groups and containers.** A group holds its shapes inside itself. A container only lists the numbers of its members (`<Ids V="101;106"/>`) and is written before them, so that it is drawn behind.

**Mind maps.** Each topic lists its children in `LevelData`/`SubLevel`, as numbers with semicolons between them.

## Open questions and notes

- The Rust reader takes y as counted from the bottom and guesses the scale from the size of the page. The description made from files of version 15.2 has y counted from the top, at 96 to the inch, and is followed here
- When EDDX took the place of EDX was not found in a source that could be checked

## Sources

- Date: no source
- [eddx-format.md](https://github.com/Swift2025/edrawmax-diagrams-skill/blob/5d7f75811644055de7fc275c155896ca83082cba/references/eddx-format.md)
- [a script that lists the content](https://github.com/Swift2025/edrawmax-diagrams-skill/blob/5d7f75811644055de7fc275c155896ca83082cba/scripts/eddx_inspect.py)
- [one that writes files](https://github.com/Swift2025/edrawmax-diagrams-skill/blob/5d7f75811644055de7fc275c155896ca83082cba/scripts/eddx_gen.py)
- [eddx2json.py](https://github.com/SuxLeing/Eddx2JSON/blob/4737ee2a25600759ecc0edb03afcec7b2432cb15/eddx2json.py)
- [SKILL.md](https://github.com/shaowen310/skills/blob/f8533fd117d8ed24f296b7d15e72c28e1d2c2fa4/eddx-translate/SKILL.md)
- [parse.rs](https://github.com/Treboroliver/rdrawcraft/blob/9bc3ea6895b62a1c28272e467f370bab77df064e/crates/eddx/src/parse.rs)
- [Edraw Max 7.9, guide in French](https://archive.org/details/manualzilla-id-6380415)
