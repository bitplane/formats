---
id: argouml-zargo
name: "ArgoUML project"
also_known_as: ["zargo", "Zipped ArgoUML project"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["zargo", "uml", "argo"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["ArgoUML project"]
first_released: ""
date_basis: "no source; ArgoUML itself first came out in April 1999, says Wikipedia"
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

# ArgoUML project

ArgoUML is a free Java program for drawing UML diagrams. A `.zargo` project is a ZIP archive with a list of its parts, the diagrams as drawings in PGML, and the model behind them in XMI. The commercial program Poseidon for UML by Gentleware has a similar format with the ending `.zuml`.

## How to recognise it

A ZIP archive (`PK` at the start) that contains one file with the ending `.argo` and one with the ending `.xmi`. The diagrams end in `.pgml`.

## Versions and variants

- **`.zargo`**: the ZIP archive described here
- **`.uml`**: the same parts joined in one XML file with the root element `uml`. ArgoUML turns a `.zargo` into this form while loading it
- **`.argo`**: the project list alone
- **`.zuml`**: the project of Poseidon for UML. TrID knows it as a ZIP archive with an `.xmi` and a `.proj` file. Its diagrams were not looked at for this page

The project carries a version number; the last source code writes 6. Older files are brought up to date with one XSL style sheet for each step.

## What opens it

| Program | What it does |
|---|---|
| [ArgoUML](https://github.com/argouml-tigris-org/argouml) | the program itself, in Java for all systems; free, with public source code |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ZargoFilePersister.java](https://github.com/argouml-tigris-org/argouml/blob/be952fcfa77451e594a41779db83e1a0d7221002/src/argouml-app/src/org/argouml/persistence/ZargoFilePersister.java) and [OldZargoFilePersister.java](https://github.com/argouml-tigris-org/argouml/blob/be952fcfa77451e594a41779db83e1a0d7221002/src/argouml-app/src/org/argouml/persistence/OldZargoFilePersister.java), ArgoUML's code for the archive
- [UmlFilePersister.java](https://github.com/argouml-tigris-org/argouml/blob/be952fcfa77451e594a41779db83e1a0d7221002/src/argouml-app/src/org/argouml/persistence/UmlFilePersister.java), the joined XML file and the version number
- [argo.tee](https://github.com/argouml-tigris-org/argouml/blob/be952fcfa77451e594a41779db83e1a0d7221002/src/argouml-app/src/org/argouml/persistence/argo.tee), [PGML.tee](https://github.com/argouml-tigris-org/argouml/blob/be952fcfa77451e594a41779db83e1a0d7221002/src/argouml-app/src/org/argouml/persistence/PGML.tee) and [todo.tee](https://github.com/argouml-tigris-org/argouml/blob/be952fcfa77451e594a41779db83e1a0d7221002/src/argouml-app/src/org/argouml/persistence/todo.tee), the templates from which the program writes the project list, the diagrams and the to-do list
- [argo.dtd](https://github.com/argouml-tigris-org/argouml/blob/be952fcfa77451e594a41779db83e1a0d7221002/src/argouml-app/src/org/argouml/persistence/argo.dtd) and [pgml.dtd](https://github.com/argouml-tigris-org/argouml/blob/be952fcfa77451e594a41779db83e1a0d7221002/src/argouml-app/src/org/argouml/persistence/pgml.dtd), the grammars of the two
- [User manual of ArgoUML](https://archive.org/details/manualzilla-id-5727126): says that a `.zargo` is a zipped file with the PGML and XMI parts, and how to take it apart by hand

## Samples

- [Test models](https://github.com/argouml-tigris-org/argouml/tree/be952fcfa77451e594a41779db83e1a0d7221002/src/argouml-core-diagrams-sequence2/tests/testmodels) in ArgoUML's repository, eleven `.zargo` files for UML 1.3 and 1.4

## Original software

- ArgoUML, from 1999. Wikipedia names version 0.35.1 of August 2014 as the last stable one.

## Related formats

- [Precision Graphics Markup Language](../p/precision-graphics-markup-language.md): the drawing language of the diagrams
- [UMLet diagram](../u/umlet-uxf.md) and [MagicDraw](../m/magicdraw.md): other UML programs

## Technical specification

All text files in the archive are UTF-8.

| File in the archive | What it holds |
|---|---|
| `<project>.argo` | the project list, written first |
| `*.pgml` | one diagram each |
| `*.todo` | the to-do list, and the hints of the program's design critics that the user has dealt with |
| `*.profile` | UML profiles |
| `*.xmi` | the UML model, written last |

If two parts would have the same name, a number is put in front. The reader takes the first `.argo` and the first `.xmi` it finds. Without an `.argo` it gives an error.

**Project list.** The root is `argo` with an attribute `version`. In it are `documentation` (author, address, program version, description), `settings` (the notation, what is shown in the classes, width of shadows, font, name of the open diagram), `searchpath`, `members` and `historyfile`. Every `member` has a `type` and a `name`. Diagrams also name their class and title there.

**Diagrams.** The root is `pgml`. Its `description` holds the Java class of the diagram and the number of the model element it belongs to; `name` is its title. All coordinates are whole numbers.

| Element | Attributes |
|---|---|
| `rectangle` | `x`, `y`, `width`, `height`; `rounding` for round corners |
| `ellipse` | centre `x`, `y`, and the radii `rx`, `ry` |
| `text` | `x`, `y`, colour, font, size, bold, italic, justification; the text is the content |
| `path` | `moveto` and `lineto` points; for a curve and a freehand line the first point is written twice; the description tells whether it is a line, a polygon, a curve or a freehand line |
| `group` | several elements; the description gives the Java class and the bounds, `href` the model element |

Shapes also have `fill` (0 or 1), `fillcolor`, `stroke` (line width) and `strokecolor`.

PGML has no notion of classes and associations, so ArgoUML hides its own data in `private` elements. For a connecting line this gives the shapes and ports at both ends (`sourcePortFig`, `destPortFig`, `sourceFigNode`, `destFigNode`), for a nested shape the one around it (`enclosingFig`). Labels along a line are `argouml:pathitem` elements with an angle and a distance from the line.

## Open questions and notes

- The layout comes from ArgoUML's own source. No file was opened, and no second reader was looked for beyond it.
- The list of formats from which this entry came gives `.zargo` to Poseidon. The source shows that it is ArgoUML's.

## Sources

- Dates: [Wikipedia on ArgoUML](https://en.wikipedia.org/wiki/ArgoUML)
- [ZargoFilePersister.java](https://github.com/argouml-tigris-org/argouml/blob/be952fcfa77451e594a41779db83e1a0d7221002/src/argouml-app/src/org/argouml/persistence/ZargoFilePersister.java)
- [OldZargoFilePersister.java](https://github.com/argouml-tigris-org/argouml/blob/be952fcfa77451e594a41779db83e1a0d7221002/src/argouml-app/src/org/argouml/persistence/OldZargoFilePersister.java)
- [UmlFilePersister.java](https://github.com/argouml-tigris-org/argouml/blob/be952fcfa77451e594a41779db83e1a0d7221002/src/argouml-app/src/org/argouml/persistence/UmlFilePersister.java)
- [argo.tee](https://github.com/argouml-tigris-org/argouml/blob/be952fcfa77451e594a41779db83e1a0d7221002/src/argouml-app/src/org/argouml/persistence/argo.tee)
- [PGML.tee](https://github.com/argouml-tigris-org/argouml/blob/be952fcfa77451e594a41779db83e1a0d7221002/src/argouml-app/src/org/argouml/persistence/PGML.tee)
- [todo.tee](https://github.com/argouml-tigris-org/argouml/blob/be952fcfa77451e594a41779db83e1a0d7221002/src/argouml-app/src/org/argouml/persistence/todo.tee)
- [argo.dtd](https://github.com/argouml-tigris-org/argouml/blob/be952fcfa77451e594a41779db83e1a0d7221002/src/argouml-app/src/org/argouml/persistence/argo.dtd)
- [pgml.dtd](https://github.com/argouml-tigris-org/argouml/blob/be952fcfa77451e594a41779db83e1a0d7221002/src/argouml-app/src/org/argouml/persistence/pgml.dtd)
- [User manual of ArgoUML](https://archive.org/details/manualzilla-id-5727126)
