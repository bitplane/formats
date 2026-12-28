---
id: astah
name: "Astah and JUDE model (ASTA, JUDE)"
also_known_as: ["JUDE", "Astah Community", "Astah Professional"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["asta", "jude"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Change Vision"]
first_released: "<=2009"
date_basis: "sourced limit: [Wikipedia on Astah](https://en.wikipedia.org/wiki/Astah), JUDE renamed Astah, September 2009"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification", "versions"]
---

# Astah and JUDE model (ASTA, JUDE)

UML and other software diagrams made with Astah, a Japanese program that was called JUDE until September 2009.

## How to recognise it

An `.asta` file is a ZIP file (`PK 03 04`) with one entry, `EntityStore`. [The author of a converter](https://github.com/maxbenschop/maben-schema/pull/2) found this in files of Astah Professional 12.0. No mark is known for `.jude`.

## Versions and variants

- `.jude` goes with the old name and `.asta` with the new one.

## What opens it

| Program | What it does |
|---|---|
| Astah (closed) | the original program. The free Community edition ended on 26 September 2018 |
| [UmlCraft](https://github.com/udvlp/UmlCraft/blob/c82664ecf45f8a0d10ead36e83ccafa91e9de2a5/README.md) (Windows, macOS, Linux; Rust, source on GitHub) | opens and writes `.asta` |
| [Maben Schema](https://github.com/maxbenschop/maben-schema/pull/2) | only writes `.asta`, with a database diagram |

## Documentation

- [Wikipedia, Astah](https://en.wikipedia.org/wiki/Astah)

## Samples

None recorded yet.

## Original software

- [Download page of the maker](https://astah.net/downloads/): trials of the present programs

It was not opened for this page.

## Related formats

- [StarUML model (MDJ, UML)](../s/staruml.md) and [UMLet diagram](../u/umlet-uxf.md) are files of other programs for UML
- [Visual Paradigm project](../v/visual-paradigm.md): files of another program for UML

## Technical specification

- `EntityStore` is a stream of Java objects that holds the whole model.
- Astah does not publish the format. The [notes on the converter](https://github.com/maxbenschop/maben-schema/pull/2) count 63 classes in what Astah writes and name the source files that describe them.

## Open questions and notes

None recorded yet.

## Sources

- [Wikipedia, Astah](https://en.wikipedia.org/wiki/Astah)
- [UmlCraft](https://github.com/udvlp/UmlCraft/blob/c82664ecf45f8a0d10ead36e83ccafa91e9de2a5/README.md)
- [Maben Schema, export for Astah](https://github.com/maxbenschop/maben-schema/pull/2)
