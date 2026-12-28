---
id: objectaid-ucls
name: "ObjectAid UML Explorer diagram"
also_known_as: []
kinds: ["vector"]
extensions: ["ucls", "useq"]
mime_types: []
platforms: ["Java"]
developers: ["ObjectAid"]
first_released: "<=2015"
date_basis: "sourced limit: a study found the ending on GitHub in the years from 2008 to 2015"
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

# ObjectAid UML Explorer diagram

Diagram of ObjectAid UML Explorer, an addition to Eclipse that draws classes of a Java program. The file names the classes and says where they stand; the program takes the fields and methods from the source code.

## How to recognise it

XML with the root element `class-diagram`, which has a `version` and attributes such as `icons` and `automaticImage`.

## Versions and variants

- `.ucls` is a class diagram.
- `.useq` is a sequence diagram, which needed a licence. Its root element is `sequence-diagram`; only an empty one was seen.

## What opens it

| Program | What it does |
|---|---|
| ObjectAid UML Explorer | the original program, an addition to Eclipse |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ObjectAid](https://github.com/iblasquez/tuto_ModelisationUML/blob/358d6b51a7a640896f3da75e319ebeac985c9dc9/ObjectAid/README.md), a tutorial in French for students, which shows both kinds of diagram.
- [filesystem-class-diagram.ucls](https://github.com/OpenSoftwareSolutions/Teamshare/blob/108d5673ec9419a1bd5e9f2d376dc2390d3f4128/DomainModel/src/filesystem/filesystem-class-diagram.ucls), a class diagram. The section below was read from it.

## Samples

- [Teamshare](https://github.com/OpenSoftwareSolutions/Teamshare/blob/108d5673ec9419a1bd5e9f2d376dc2390d3f4128/DomainModel/src/filesystem/filesystem-class-diagram.ucls), one class diagram.
- ddd-leaven-v2: [`OrderingService.ucls`](https://github.com/BottegaIT/ddd-leaven-v2/blob/a1a0cf597e430cf58afe627cd5a724fa33665d2e/diagrams/OrderingService.ucls) (3,384 bytes), [`payments.ucls`](https://github.com/BottegaIT/ddd-leaven-v2/blob/a1a0cf597e430cf58afe627cd5a724fa33665d2e/diagrams/payments.ucls) (6,186)
- SlotMachine: [`sequence.useq`](https://github.com/RD02220/SlotMachine/blob/d37a0b35a9e6b09d8197c63ee1c41cbd9de61540/src/sequence.useq) (70 bytes), a sequence diagram with nothing in it but the root element, `sequence-diagram`

## Original software

ObjectAid UML Explorer.

## Related formats

None known.

## Technical specification

The attributes of the root say what the program adds by itself: `generalizations`, `realizations`, `associations`, `dependencies` and `nesting-relationships`. `automaticImage="PNG"` stands for a picture that is saved along with the diagram.

A `class`:

| | |
|---|---|
| `id` | number in the diagram |
| `language`, `name` | `java`, and the full name such as `filesystem.File` |
| `project`, `file`, `binary` | where the source code is |
| `corner` | name of the corner style |
| `position` | `x`, `y`, `width`, `height`. A width or height of -1 leaves the size to the program |
| `display` | what is shown: `stereotype`, `package`, `initial-value`, `signature`, `visibility`, and inside it `attributes` and `operations`, each with `public`, `package`, `protected` and `private` |

An `association` has two `end` elements with `type` `SOURCE` and `TARGET`. `refId` is the number of the class. Inside stand `attribute` with its name and `multiplicity` with `minimum` and `maximum`; 2147483647 means "many". A `dependency` has two ends without these.

At the end `classifier-display` and `association-display` hold the settings for new classes and lines.

## Open questions and notes

- The names of fields and methods are not in the file, except for the fields behind the associations. Without the source code only empty boxes can be drawn
- The layout was read from one file. The site of the maker does not allow automatic reading and was not opened

## Sources

- Date: [A study of UML files on GitHub, IEEE, 2025](https://archive.org/details/icse_uml), as a limit. It says that `.ucls` started to become popular between 2008 and 2015
- [ObjectAid](https://github.com/iblasquez/tuto_ModelisationUML/blob/358d6b51a7a640896f3da75e319ebeac985c9dc9/ObjectAid/README.md)
- [filesystem-class-diagram.ucls](https://github.com/OpenSoftwareSolutions/Teamshare/blob/108d5673ec9419a1bd5e9f2d376dc2390d3f4128/DomainModel/src/filesystem/filesystem-class-diagram.ucls)
