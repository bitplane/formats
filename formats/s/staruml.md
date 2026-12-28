---
id: staruml
name: "StarUML model (MDJ, UML)"
also_known_as: []
kinds: ["vector", "document, catalogue or container"]
extensions: ["mdj", "mdf", "uml"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["MKLabs"]
first_released: "2005"
date_basis: "sourced: [Wikipedia on StarUML](https://en.wikipedia.org/wiki/StarUML), StarUML 5.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# StarUML model (MDJ, UML)

Diagrams for the design of software. The file holds the model, with its classes and links, and the diagrams that show it. StarUML 1 (called 5.0) wrote XML; the program was written anew and since 2014 writes JSON.

## How to recognise it

| Ending | Mark |
|---|---|
| `.mdj` | JSON, starting with `{`; the names `_type`, `_parent` and `ownedElements` appear |
| `.uml` | XML that names `www.staruml.com` |

From the lists of TrID, made from 15 and 29 files.

## Versions and variants

| Ending | Version |
|---|---|
| `.uml` | the open source program of 2005 to 2010 |
| `.mdj` | version 2.0.0 (2014) and later |
| `.mdf` | a part of a model, called a fragment |

`.suml` is also listed for StarUML; nothing on it was found.

## What opens it

| Program | What it does |
|---|---|
| StarUML of 2005 to 2010 | open source; for `.uml` |
| StarUML 2 and later (closed) | for `.mdj`; also opens the files of StarUML 1 |

## Documentation

- [StarUML, managing a project](https://docs.staruml.io/user-guide/managing-project): from the makers
- [Wikipedia, StarUML](https://en.wikipedia.org/wiki/StarUML)
- [TrID, M](https://mark0.net/soft-trid-deflist-m.html) and [U](https://mark0.net/soft-trid-deflist-u.html)

## Samples

None recorded yet.

## Original software

- [Download page of the maker](https://staruml.io/download/): trial of the present version, for Windows, macOS and Linux. The older program that wrote `.uml` was not looked for

It was not opened for this page.

## Related formats

- [UMLet diagram](../u/umlet-uxf.md) and [Astah and JUDE model (ASTA, JUDE)](../a/astah.md) are files of other programs for UML
- [Visual Paradigm project](../v/visual-paradigm.md) and [Software Ideas Modeler project](../s/software-ideas-modeler.md): files of other programs for UML

## Technical specification

- `.mdj` is plain JSON text. Each object has a `_type` and points to its `_parent`.

## Open questions and notes

None recorded yet.

## Sources

- [StarUML, managing a project](https://docs.staruml.io/user-guide/managing-project)
- [Wikipedia, StarUML](https://en.wikipedia.org/wiki/StarUML)
- [TrID, M](https://mark0.net/soft-trid-deflist-m.html)
- [U](https://mark0.net/soft-trid-deflist-u.html)
