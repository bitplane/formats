---
id: together-diagram
name: "Together diagram"
also_known_as: ["Borland Together diagram", "TogetherSoft diagram"]
kinds: ["vector"]
extensions: ["txvpck", "txvclassdiagram20", "txvactivitydiagram20", "txvusecasediagram20", "txvsequencediagram20"]
mime_types: []
platforms: ["Java"]
developers: ["Object International", "TogetherSoft", "Borland", "Micro Focus", "OpenText"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "documentation", "second reader"]
---

# Together diagram

View file of Together, a program for UML diagrams that keeps the model and the source code in step. Object International in Germany made the first versions, and TogetherSoft, Borland, Micro Focus and OpenText followed as owners. The files name the classes in a diagram and little else.

## How to recognise it

XML with the root element `nodeSet`, and in it a `view` with a `uin` and `property` elements such as `$metaclass`.

## Versions and variants

| Ending | Diagram |
|---|---|
| `.txvpck` | package and class diagram of UML 1.4 |
| `.txvclassdiagram20` | class diagram of UML 2.0 |
| `.txvactivitydiagram20` | activity diagram of UML 2.0 |
| `.txvusecasediagram20` | use case diagram of UML 2.0 |
| `.txvsequencediagram20` | sequence diagram of UML 2.0 |

The first three kinds come from a list of signatures, the last two from files in a project. A `.txvpck`, a class diagram and an activity diagram were read. The `.txvpck` was made with Delphi, whose modelling uses the same build.

## What opens it

| Program | What it does |
|---|---|
| Together | the original program. The last version named by Wikipedia is 14.0.0 of October 2021 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [default.txvpck](https://github.com/gabr42/OmniThreadLibrary/blob/42795d0f07a65ed8b82515086a5a03433b8f665a/doc/ModelSupport_OmniThreadLibrary_UML/OtlComm/default.txvpck), the diagram of a Delphi unit. The section below was read from it.

## Samples

- [OmniThreadLibrary](https://github.com/gabr42/OmniThreadLibrary/blob/42795d0f07a65ed8b82515086a5a03433b8f665a/doc/ModelSupport_OmniThreadLibrary_UML/OtlComm/default.txvpck), a diagram, with others in the folders next to it.
- jdonframework: [default.txvClassDiagram20](https://github.com/banq/jdonframework/blob/9a9fa5921bab875579f397c32c7438e507735d9d/example/cargo/Model%20Folder/ship/domain/default.txvClassDiagram20) (4,954 bytes), a class diagram
- cryptic-crossword-solver: [an activity diagram](https://github.com/LukeHackett/cryptic-crossword-solver/blob/fbe64d6c0ad5eeb114f4199dbb5f95f28dd73f0d/design/Model%20Folder/System%20Activity.txvActivityDiagram20) (10,580 bytes), [a use case diagram](https://github.com/LukeHackett/cryptic-crossword-solver/blob/fbe64d6c0ad5eeb114f4199dbb5f95f28dd73f0d/design/Model%20Folder/System%20Use%20Case.txvUseCaseDiagram20) (3,019 bytes) and [a sequence diagram](https://github.com/LukeHackett/cryptic-crossword-solver/blob/fbe64d6c0ad5eeb114f4199dbb5f95f28dd73f0d/design/Model%20Folder/Solving%20a%20Clue.txvSequenceDiagram20) (16,032 bytes)

## Original software

Together; Delphi.

## Related formats

None known.

## Technical specification

| Element | |
|---|---|
| `nodeSet` | the file, with `version="1.0"` in the `.txvpck`, `1.1` in the diagrams of UML 2.0 |
| `view` | the diagram, with a random name in `uin` |
| `property` | `name` and `value` |
| `reference` | something shown in the diagram. `referencedUin` names it. References can be nested: a class holds its members |

Properties in the `.txvpck`:

| Name | Value |
|---|---|
| `$metaclass` | kind of diagram: `Package Diagram` |
| `$name` | name of the diagram: `default` |
| `$defaultDiagram` | `true` |
| `$shortcutReference` | `true` for a class shown from elsewhere |

In the two diagrams of UML 2.0 `$metaclass` is `ClassDiagram20` or `ActivityDiagram20`, and they hold the places too:

| Name | Value |
|---|---|
| `bounds` | four numbers for a box, such as `357,191,121,41`; they fit left, top, width and height |
| `location_set_by_user`, `bounds_setted_by_user` | `true` where somebody moved or sized the box |
| `sourceAnchor`, `targetAnchor` | the ends of a line, as two numbers each |
| `bendpoints`, `smooth_bendpoints` | the corners of the line between them |

A name in `referencedUin` looks like `delphi:e_class:src:project:unit.class`: language, kind, place and full name. Kinds in the example are `e_class`, `e_field`, `e_method`, `e_property`, and `l_ast` and `l_impl`, which seem to stand for an association and for a class that fulfils an interface.

## Open questions and notes

- The `.txvpck` holds no places or sizes, the diagrams of UML 2.0 do. Colours were not seen
- The first release was in 1998 according to Wikipedia. When these files came into use is not known
- The layout was read from three files

## Sources

- Date: no source
- History: [Together (software)](https://en.wikipedia.org/wiki/Together_(software)), Wikipedia.
- Endings: [TrID definitions, T](https://mark0.net/soft-trid-deflist-t.html).
- [default.txvpck](https://github.com/gabr42/OmniThreadLibrary/blob/42795d0f07a65ed8b82515086a5a03433b8f665a/doc/ModelSupport_OmniThreadLibrary_UML/OtlComm/default.txvpck), [default.txvClassDiagram20](https://github.com/banq/jdonframework/blob/9a9fa5921bab875579f397c32c7438e507735d9d/example/cargo/Model%20Folder/ship/domain/default.txvClassDiagram20), [System Activity.txvActivityDiagram20](https://github.com/LukeHackett/cryptic-crossword-solver/blob/fbe64d6c0ad5eeb114f4199dbb5f95f28dd73f0d/design/Model%20Folder/System%20Activity.txvActivityDiagram20)
