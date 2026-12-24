---
id: together-diagram
name: "Together diagram"
also_known_as: ["Borland Together diagram", "TogetherSoft diagram"]
kinds: ["vector"]
extensions: ["txvpck", "txvclassdiagram20", "txvactivitydiagram20"]
mime_types: []
platforms: ["Java"]
developers: ["Object International", "TogetherSoft", "Borland", "Micro Focus", "OpenText"]
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "documentation", "second reader"]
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

The kinds come from a list of signatures; only a `.txvpck` file was seen. It was made with Delphi, whose modelling uses the same build.

## What opens it

| Program | What it does |
|---|---|
| Together | the original program. The last version named by Wikipedia is 14.0.0 of October 2021 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [default.txvpck](https://github.com/gabr42/OmniThreadLibrary/blob/42795d0f07a65ed8b82515086a5a03433b8f665a/doc/ModelSupport_OmniThreadLibrary_UML/OtlComm/default.txvpck), the diagram of a Delphi unit. The section below was read from it.

## Samples

- [OmniThreadLibrary](https://github.com/gabr42/OmniThreadLibrary/blob/42795d0f07a65ed8b82515086a5a03433b8f665a/doc/ModelSupport_OmniThreadLibrary_UML/OtlComm/default.txvpck), a diagram, with others in the folders next to it.

## Original software

Together; Delphi.

## Related formats

None known.

## Technical specification

| Element | |
|---|---|
| `nodeSet` | the file, with `version="1.0"` |
| `view` | the diagram, with a random name in `uin` |
| `property` | `name` and `value` |
| `reference` | something shown in the diagram. `referencedUin` names it. References can be nested: a class holds its members |

Properties in the example:

| Name | Value |
|---|---|
| `$metaclass` | kind of diagram: `Package Diagram` |
| `$name` | name of the diagram: `default` |
| `$defaultDiagram` | `true` |
| `$shortcutReference` | `true` for a class shown from elsewhere |

A name in `referencedUin` looks like `delphi:e_class:src:project:unit.class`: language, kind, place and full name. Kinds in the example are `e_class`, `e_field`, `e_method`, `e_property`, and `l_ast` and `l_impl`, which seem to stand for an association and for a class that fulfils an interface.

## Open questions and notes

- The example holds no places, sizes or colours. Whether they are written once somebody moves a box by hand is not known
- The first release was in 1998 according to Wikipedia. When these files came into use is not known
- The layout was read from one file

## Sources

- Date: no source
- History: [Together (software)](https://en.wikipedia.org/wiki/Together_(software)), Wikipedia.
- Endings: [TrID definitions, T](https://mark0.net/soft-trid-deflist-t.html).
- [default.txvpck](https://github.com/gabr42/OmniThreadLibrary/blob/42795d0f07a65ed8b82515086a5a03433b8f665a/doc/ModelSupport_OmniThreadLibrary_UML/OtlComm/default.txvpck)
