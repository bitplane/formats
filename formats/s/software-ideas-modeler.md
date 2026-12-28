---
id: software-ideas-modeler
name: "Software Ideas Modeler project (SIMP)"
also_known_as: []
kinds: ["vector", "document, catalogue or container"]
extensions: ["simp"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["Dusan Rodina"]
first_released: "<=2011"
date_basis: "sourced limit: [the author in his forum](https://www.softwareideas.net/tp/30/Archive?page=7), 20 February 2011"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification"]
---

# Software Ideas Modeler project (SIMP)

UML and other diagrams from Software Ideas Modeler.

## How to recognise it

- XML in UTF-8 with a byte order mark. The outermost element is `sim-project`; its attribute `version` gives the version of the program, for example `version="11.50"`. This was read in three of the samples below, of versions 8.55, 10.65 and 11.50.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Software Ideas Modeler (closed) | the original program |

## Documentation

- [Forum of the program](https://www.softwareideas.net/tp/30/Archive?page=7): the author on the layout

## Samples

- [`Project Documents.simp`](https://github.com/Ordisoftware/Guidelines/blob/ca6cb19380cdd6c5705c78d5d29e19b32393beb4/Source/Project%20Documents.simp) (9,241 bytes, version 11.50), a package diagram, in the guidelines of Ordisoftware
- [`Project.simp`](https://github.com/peterMuriuki/shl/blob/4403f9e751a8c13b8c0436bb82cba3948abcf973/designs/uml/Project.simp) (17,129 bytes, version 10.65), a class diagram
- [`Project_USECASE.simp`](https://github.com/quantdse60878/HSTS/blob/1a0e5830aa3ff1db2f066c2abe471732be9ebdc8/docs/diagrams/Project_USECASE.simp) (286,266 bytes, version 8.55) and six others, in [`docs/diagrams` of HSTS](https://github.com/quantdse60878/HSTS/tree/1a0e5830aa3ff1db2f066c2abe471732be9ebdc8/docs/diagrams)

## Original software

- [Download page of the maker](https://www.softwareideas.net/en/download), for Windows; under Linux and macOS it runs with Mono

## Related formats

- [StarUML model (MDJ, UML)](../s/staruml.md), [Astah and JUDE model (ASTA, JUDE)](../a/astah.md) and [Visual Paradigm project (VPP)](../v/visual-paradigm.md): files of other programs for UML

## Technical specification

The author names two main parts: the model, with all things in it, and the diagrams that show them. The samples of versions 10.65 and 11.50 are built like this:

- `sim-project`
  - `meta`: name, authors and description of the project
  - `counters`: the last numbers given to new things
  - `management`: persons, tasks and the like
  - `glossary`, `types`, `items`
  - `models`, with one or more `model`
    - `diagram`, with `type` (such as `uml-class` or `uml-package`) and `name`
      - `style`: background and colours, written as `#FFFFFFFF`
      - `abstract-items`: the things of the diagram, each an `item` with `id`, `type`, `name` and `owner`
      - `layer`: the drawn things, each an `item` with the `id` of its thing and a `layout` with `x`, `y`, `width` and `height`

An example of a place in the drawing: `<layout ax="50" ay="20" awidth="1130" aheight="70" x="50" y="20" width="1130" height="70" />`.

## Open questions and notes

None recorded yet.

## Sources

- [Forum of the program](https://www.softwareideas.net/tp/30/Archive?page=7)
- The samples of Ordisoftware and of the shl project, read as text; of the HSTS file only the first lines
