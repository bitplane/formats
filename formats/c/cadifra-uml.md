---
id: cadifra-uml
name: "Cadifra UML Editor diagram"
also_known_as: ["Cadifra Diagram"]
kinds: ["vector"]
extensions: ["cdd"]
mime_types: []
platforms: ["Windows"]
developers: ["Adrian and Frank Buehlmann"]
first_released: "<=2003"
date_basis: "sourced limit: the oldest parts of the published schema are dated December 2003"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: []
---

# Cadifra UML Editor diagram

Cadifra UML Editor is a program for Windows that draws UML diagrams: class, object, sequence, state and use case diagrams. Its `.cdd` files are XML, and the makers publish a schema for them.

## How to recognise it

The file is XML in UTF-8. The outermost element is `Diagram` in the namespace `http://www.cadifra.com/schema/1.0`, with an attribute `ProductVersion`.

Do not mix it up with the `.cdd` files of ConceptDraw, which is another program.

## Versions and variants

The published schema is version 1.3. The basic namespace has kept the number 1.0; what came later, the styles of elements, has a namespace of its own, `http://www.cadifra.com/schema/1.3`.

## What opens it

| Program | What it does |
|---|---|
| [Cadifra UML Editor](https://www.cadifra.com/download/) | the program itself, for Windows; after a 30 day trial it goes on working as a viewer that also prints |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [File Format](https://www.cadifra.com/schema/), the makers' page with the schema `Schema1.3.zip` in the compact syntax of RELAX NG

## Samples

- [DefaultTask.cdd](https://www.cadifra.com/examples/DefaultTask.cdd), the makers' own example, a class diagram

## Original software

- Cadifra UML Editor, Windows. The makers' page describes version 1.3.4.

## Related formats

- [Visual Studio class diagram](../v/visual-studio-class-diagram.md), [UMLet diagram](../u/umlet-uxf.md), [ObjectAid UML Explorer diagram](../o/objectaid-ucls.md) and [Eclipse UML2 Tools diagram](../e/eclipse-uml2-tools-diagram.md): files of other programs for UML diagrams

## Technical specification

The parts of the drawing lie in the `Diagram` element, in any order. A package can also hold classes, notes, texts and further packages of its own, a state other states, and a system its use cases. Every element that stands for a part of the drawing has an attribute `id`, and others refer to it by that name.

| Element | Meaning | Main attributes |
|---|---|---|
| `Page` | paper (at most one) | `Size`, `Width`, `Height`, `Landscape`, `Rows`, `Columns`, `Margins` and `CutGlueMargins` (left, top, right, bottom), `Scale` |
| `DiagramType` | kind of diagram (at most one) | `TypeValue`, a number |
| `Style` | fonts and colours (at most one) | see below |
| `Class`, `Package`, `Object`, `State`, `UseCase`, `System`, `Actor`, `Note`, `SeqObject` | boxes and other figures | `Pos`, `Size`, `ElementStyle` (not for `Actor`); a class can be `Abstract` |
| `Compartment`, `ObjectCompartment`, `StateCompartment`, `Qualifier`, `ObjectQualifier` | parts of boxes | `Pos`, `Size` |
| `InitialState`, `FinalState`, `ForkState` | marks in state diagrams | `Pos`; for a fork also `Len` and `V` |
| `FreeText` | text | `Pos`, `Origin` |
| `Assoc`, `AssocClassConnector`, `Generalization`, `Dependency`, `Link`, `Message`, `Return`, `Transition`, `UseCaseAssoc`, `UseCaseGeneralization` | lines | none; see below |

`Pos` and `Size` hold two whole numbers. In the makers' example the page has `Width` 21000 and `Height` 29700, which fits A4 paper measured in hundredths of a millimetre; it is marked as `Landscape` all the same, so the two seem to be those of the upright sheet. There the numbers for the vertical direction are negative, so they seem to count upwards; the schema says nothing about either.

A line is made of `End`, `Join` and `Segment` elements. Ends and joins (corners) have a position in floating point numbers. In associations, links, dependencies and generalizations a segment names the two points it joins in `Ends`, and can be marked `Oblique`; so a line can branch. In the other lines ends, segments and joins follow each other in order, and `H` seems to mark a horizontal segment. An end names the box it touches in `Class`, `Object`, `State`, `UseCase`, `Actor`, `Qualifier` or `Party`, and mostly has a number `Type` for its form (`ArrowType` at the target of a message). The meaning of the numbers isn't explained. A line from a note to something else is a `NoteConnector` inside the note.

In sequence diagrams an object has a `LifeLine` with a length `Len`, and on it `Activation` elements. Labels of lines are `FreeText` elements inside an `Anchor`, which has a position on the line.

Texts are in an element `Text`. An empty element `p` marks a new line.

`Style` holds `dir` elements nested in each other, each with a name `n` and, if they differ from the level above, `Typeface`, `Size` and `Bold`. In the example they are called `Base`, `Class Diagram`, `Class`, `Note` and so on. The schema has after them `ElementStyle` elements with a name and a `FillColor`.

## Open questions and notes

- The layout was read from the makers' schema and their example. The numbers for types of ends and diagrams aren't explained there.
- The schema demands at least one `ElementStyle`, but the example, saved by version 1.3.1, has none.

## Sources

- [File Format](https://www.cadifra.com/schema/)
