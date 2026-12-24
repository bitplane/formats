---
id: eclipse-uml2-tools-diagram
name: "Eclipse UML2 Tools diagram"
also_known_as: ["UML2Tools diagram", "GMF notation file"]
kinds: ["vector"]
extensions: ["umlclass_diagram", "umlstatemachine_diagram"]
mime_types: []
platforms: ["Java"]
developers: ["Eclipse Foundation"]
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

# Eclipse UML2 Tools diagram

Diagram of UML2 Tools, a set of editors for UML in the development environment Eclipse. Two files belong together: a model `.uml` with the names and relations, and this file with the places and looks. Each kind of diagram has an ending of its own.

## How to recognise it

XML (XMI 2.0) with the root element `notation:Diagram`. Its `type` names the kind of diagram, for example `UMLClass`. The namespace is `http://www.eclipse.org/gmf/runtime/1.0.1/notation`.

## Versions and variants

There are editors for the diagrams of structure and of behaviour in UML. Only a class diagram was looked at. The notation comes from the Graphical Modeling Framework of Eclipse, so editors for other subjects that were made with it save files of the same build.

## What opens it

| Program | What it does |
|---|---|
| UML2 Tools in [Eclipse](https://wiki.eclipse.org/MDT-UML2Tools_FAQ) | the original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MDT-UML2Tools FAQ](https://wiki.eclipse.org/MDT-UML2Tools_FAQ), questions and answers of the project, which list the diagrams.
- [spip.umlclass_diagram](https://github.com/samszo/onadabase/blob/79102b88a4ef29b76af611216b4b5f669caffdfc/uml/spip.umlclass_diagram), a class diagram. The section below was read from it.

## Samples

- [onadabase](https://github.com/samszo/onadabase/blob/79102b88a4ef29b76af611216b4b5f669caffdfc/uml/spip.umlclass_diagram), one class diagram.

## Original software

UML2 Tools (Eclipse).

## Related formats

None known.

## Technical specification

| Element | |
|---|---|
| `notation:Diagram` | the whole diagram: `type`, `name`, `measurementUnit` ("Pixel") |
| `children` with `xmi:type="notation:Node"` | a box, or a part of a box. Boxes can be nested. `type` is a number for the kind, for example 2001 |
| `styles` | look: `notation:ShapeStyle` with the font, `notation:DrawerStyle` with `collapsed`, and others |
| `element` | the thing shown: `href="file.uml#number"` points into the model |
| `layoutConstraint` with `notation:Bounds` | `x`, `y`, `width`, `height`. Values can be missing, probably when they are 0 |
| `layoutConstraint` with `notation:Location` | only `x` and `y`, for a label |
| `edges` with `notation:Edge` | a line: `source` and `target` are the numbers of two nodes |
| `bendpoints` | bends of the line |
| `sourceAnchor`, `targetAnchor` | where the line touches the box: `id="(0.43,0.15)"`, as a share of width and height |

`bendpoints` has an attribute `points` such as `[7, -12, 0, 70]$[…]`. Each bend has four numbers, and a dollar sign stands between bends. By the name `RelativeBendpoints` the first two are the distance from the start of the line and the last two the distance from its end; this was not checked against a program.

## Open questions and notes

- Without the `.uml` file only boxes and lines can be drawn. The names of the classes are not in the diagram
- The meaning of the numbers in `type` is fixed by the editor of each diagram and was not looked up

## Sources

- Date: no source
- [MDT-UML2Tools FAQ](https://wiki.eclipse.org/MDT-UML2Tools_FAQ)
- [spip.umlclass_diagram](https://github.com/samszo/onadabase/blob/79102b88a4ef29b76af611216b4b5f669caffdfc/uml/spip.umlclass_diagram)
