---
id: umlet-uxf
name: "UMLet diagram"
also_known_as: ["UXF"]
kinds: ["vector"]
extensions: ["uxf"]
mime_types: []
platforms: []
developers: ["UMLet"]
first_released: ""
date_basis: "no source; the program's web page says it has been made since 2001"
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

# UMLet diagram

Diagram made with UMLet, a free program for quick UML drawings, or with Umletino, its version for web browsers. The file is XML. Most of what an element looks like isn't stored as numbers. It follows from a few lines of plain text that the user types for each element.

## How to recognise it

An XML file with the root element `<diagram program="umlet" version="15.0.0">`; the version is that of the program.

## Versions and variants

- The program has two generations of elements. New ones carry an `<id>`, old ones a `<type>` with the name of a Java class. Both can stand in one file.
- Up to version 12, elements of a group stood inside a `<group>` tag. Since version 13, a line `group=` in the element's text does this. The program still reads the older form.

## What opens it

| Program | What it does |
|---|---|
| [UMLet](https://github.com/umlet/umlet) | free, reads and writes; exports BMP, EPS, GIF, JPEG, PDF, PNG and SVG |
| [Umletino](https://www.umletino.com/) | free, the same in a web browser |
| [uxf2png.py](https://github.com/elisqose/CateringEventManagement/blob/add162a54cbf48b5b55585a84a03ee7275ab2e29/allegato-tecnico/uxf2png.py) | free script made for one project, turns simple diagrams into SVG and PNG; it doesn't look at the zoom level |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [DiagramFileHandler.java](https://github.com/umlet/umlet/blob/27228e67f025d2fc1f83c3edb92f4850bb929ab1/umlet-swing/src/main/java/com/baselet/diagram/io/DiagramFileHandler.java), where UMLet writes the file
- [InputHandler.java](https://github.com/umlet/umlet/blob/27228e67f025d2fc1f83c3edb92f4850bb929ab1/umlet-swing/src/main/java/com/baselet/diagram/io/InputHandler.java), where it reads it
- [ElementId.java](https://github.com/umlet/umlet/blob/27228e67f025d2fc1f83c3edb92f4850bb929ab1/umlet-elements/src/main/java/com/baselet/control/enums/ElementId.java), the names of the new elements
- [Relation.java](https://github.com/umlet/umlet/blob/27228e67f025d2fc1f83c3edb92f4850bb929ab1/umlet-elements/src/main/java/com/baselet/element/relation/Relation.java), the connecting lines

## Samples

- [uxfFile.md](https://github.com/simuliinc/ReArc/blob/d4fd65d9601480918c761d08b9f99c0a7a37c9ae/docs/uxfFile.md), a whole diagram printed as text

## Original software

UMLet, as a program of its own and as an add-on for Eclipse and Visual Studio Code.

## Related formats

- [pgAdmin ERD project](../p/pgadmin-erd.md), another diagram format of this kind
- [StarUML model](../s/staruml.md) and [Astah and JUDE model](../a/astah.md) are files of other programs for UML

## Technical specification

Inside `<diagram>` come these parts:

| Tag | Content |
|---|---|
| `<help_text>` | only there if the user changed it: the text shown when nothing is selected. It also sets the font and its size for the whole diagram |
| `<zoom_level>` | size of the grid in pixels, 10 at 100 % |
| `<element>` | one for each thing on the page |

An `<element>` holds:

| Tag | Content |
|---|---|
| `<id>` | kind of a new element |
| `<type>` | in its place for an old element: name of the Java class |
| `<coordinates>` | `<x>`, `<y>`, `<w>` and `<h>`: left, top, width and height in whole pixels, at the zoom level of the file |
| `<panel_attributes>` | the text of the element |
| `<additional_attributes>` | the points of a line; empty for most others |
| `<custom_code>` | only for elements that the user made: their source text in Java, which UMLet compiles when it opens the file |

The kinds are `UMLClass`, `UMLUseCase`, `UMLInterface`, `UMLActor`, `UMLState`, `UMLObject`, `UMLTimer`, `UMLSpecialState`, `UMLNote`, `UMLSyncBarHorizontal`, `UMLSyncBarVertical`, `UMLPackage`, `UMLFrame`, `UMLDeployment`, `UMLGeneric`, `UMLHierarchy`, `UMLSequenceAllInOne`, `Relation`, `Text` and `PlotGrid`.

**Text.** Each line is shown as it stands, except that:

- a line `--` or `-` draws a dividing line in elements like the class
- a line `key=value` is a setting: `bg` and `fg` for the colours, `fontsize`, `lt` for the kind of line, `lw` for its width, `transparency` in per cent, `layer` (0 if missing; higher numbers lie on top), `group`, `halign`, `valign` and `style`

For a `Relation`, `lt` also gives the ends of the line, for instance `lt=<-`.

**Points of a relation.** They are a list of numbers `x;y;x;y;...`, measured from the top left corner of the element. They are always stored as at 100 % zoom, also when the coordinates of the element aren't. In a file with zoom level 7, the numbers have to be multiplied by 0.7.

## Open questions and notes

- The text of the elements decides on their look, so a full reader has to copy the drawing rules of UMLet for each kind of element.

## Sources

- Year of the program: [UMLet](https://www.umlet.com/)
- [DiagramFileHandler.java](https://github.com/umlet/umlet/blob/27228e67f025d2fc1f83c3edb92f4850bb929ab1/umlet-swing/src/main/java/com/baselet/diagram/io/DiagramFileHandler.java)
- [InputHandler.java](https://github.com/umlet/umlet/blob/27228e67f025d2fc1f83c3edb92f4850bb929ab1/umlet-swing/src/main/java/com/baselet/diagram/io/InputHandler.java)
- [ElementId.java](https://github.com/umlet/umlet/blob/27228e67f025d2fc1f83c3edb92f4850bb929ab1/umlet-elements/src/main/java/com/baselet/control/enums/ElementId.java)
- [Relation.java](https://github.com/umlet/umlet/blob/27228e67f025d2fc1f83c3edb92f4850bb929ab1/umlet-elements/src/main/java/com/baselet/element/relation/Relation.java)
