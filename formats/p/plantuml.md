---
id: plantuml
name: "PlantUML diagram"
also_known_as: []
kinds: ["vector"]
extensions: ["puml", "pu"]
mime_types: []
platforms: ["Linux", "macOS", "Windows"]
developers: ["Arnaud Roques"]
first_released: "2009"
date_basis: "sourced: first release on 17 April 2009, Wikipedia"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# PlantUML diagram

A text that describes a diagram: who sends a message to whom, which class belongs to which. The free program PlantUML draws it. The file has no positions; the program decides where everything goes.

## How to recognise it

- Plain text with a line `@startuml` at the start of the diagram and `@enduml` at its end
- Other kinds of diagram begin with other words, for example `@startditaa`, always `@start…` and `@end…`

## Versions and variants

- A diagram can stand alone or inside a text, HTML or Java file. PlantUML searches the file for the `@start…` lines
- **Encoded text** for web addresses, see the specification
- PNG files made by PlantUML carry the text of the diagram with them

## What opens it

| Program | What it does |
|---|---|
| [PlantUML](https://plantuml.com/) | draws the diagrams as PNG, SVG, LaTeX or characters. Java, GNU General Public License. Many commits of the project were made with AI tools |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Embedded diagrams](https://plantuml.com/sources), PlantUML's own page about the files and their names
- [Sequence diagram](https://plantuml.com/sequence-diagram), PlantUML's guide to one kind of diagram
- [Text encoding](https://plantuml.com/text-encoding), PlantUML's own page
- [AsciiEncoder.java](https://github.com/PlantUML/plantuml/blob/fea90fc6fb66ab6626a8af5faa28c686c5670646/src/main/java/net/sourceforge/plantuml/code/AsciiEncoder.java), [TranscoderSmart.java](https://github.com/PlantUML/plantuml/blob/fea90fc6fb66ab6626a8af5faa28c686c5670646/src/main/java/net/sourceforge/plantuml/code/TranscoderSmart.java) and [CompressionZlib.java](https://github.com/PlantUML/plantuml/blob/fea90fc6fb66ab6626a8af5faa28c686c5670646/src/main/java/net/sourceforge/plantuml/code/CompressionZlib.java), PlantUML's source: the encoded text
- [PngIOMetadata.java](https://github.com/PlantUML/plantuml/blob/fea90fc6fb66ab6626a8af5faa28c686c5670646/src/main/java/net/sourceforge/plantuml/png/PngIOMetadata.java), PlantUML's source: the text in PNG files

## Samples

None recorded yet.

## Original software

- PlantUML, a Java program, uses Graphviz to arrange many of the diagrams

## Related formats

- [UMLet diagram](../u/umlet-uxf.md), [ArgoUML project](../a/argouml-zargo.md) and [Together diagram](../t/together-diagram.md) keep UML diagrams with positions
- [PNG](../p/png.md) and [Scalable Vector Graphics](../s/scalable-vector-graphics.md) are the usual results

## Technical specification

Line based text. A name after `@startuml` is the name of the picture file. A file can hold several diagrams.

**Comments:** a line that begins with `'`, or everything from `/'` to `'/`.

**Sequence diagram**, as an example of the language:

| Text | Meaning |
|---|---|
| `Alice -> Bob: Hello` | an arrow from Alice to Bob with a text |
| `Bob --> Alice: Hi` | the same with a dotted line |
| `participant "Long name" as L` | a participant with a short name. `actor`, `boundary`, `control`, `entity`, `database`, `collections` and `queue` give other shapes |
| `participant L order 10` | a place in the row |
| `participant L #99FF99` | background colour |
| `activate L`, `deactivate L`, `destroy L` | the life line of a participant |
| `skinparam name value` | appearance of the whole diagram |

The other kinds of diagram have their own words. They aren't listed here.

**Encoded text.** For use in a web address:

1. The text in UTF-8.
2. Packed with Deflate, without the header of zlib.
3. Every 3 bytes, 24 bits with the highest first, become 4 characters of 6 bits. 0 to 63 are `0`–`9`, `A`–`Z`, `a`–`z`, `-` and `_`. The last group is filled with zero bytes. Base64 has a different order of characters.

A start of `~h` means hexadecimal text without packing. The program also reads `~0` (the usual way), `~1` (an older packing), `~g` (gzip) and `~zip~`.

**In PNG files** the text of the diagram is in an `iTXt` chunk with the keyword `plantuml`.

## Open questions and notes

- The language has grown over the years. No list of its changes was looked at
- Whether the text in the `iTXt` chunk is plain or encoded wasn't checked. PlantUML's website says "encoded text"

## Sources

- Date, author and output forms: [Wikipedia](https://en.wikipedia.org/wiki/PlantUML)
- `@start…` lines: [PlantUML, questions and answers](https://plantuml.com/faq)
- Text in PNG files: [PlantUML server](https://plantuml.com/server)
- [Embedded diagrams](https://plantuml.com/sources)
- [Sequence diagram](https://plantuml.com/sequence-diagram)
- [Text encoding](https://plantuml.com/text-encoding)
- [AsciiEncoder.java](https://github.com/PlantUML/plantuml/blob/fea90fc6fb66ab6626a8af5faa28c686c5670646/src/main/java/net/sourceforge/plantuml/code/AsciiEncoder.java)
- [TranscoderSmart.java](https://github.com/PlantUML/plantuml/blob/fea90fc6fb66ab6626a8af5faa28c686c5670646/src/main/java/net/sourceforge/plantuml/code/TranscoderSmart.java)
- [CompressionZlib.java](https://github.com/PlantUML/plantuml/blob/fea90fc6fb66ab6626a8af5faa28c686c5670646/src/main/java/net/sourceforge/plantuml/code/CompressionZlib.java)
- [PngIOMetadata.java](https://github.com/PlantUML/plantuml/blob/fea90fc6fb66ab6626a8af5faa28c686c5670646/src/main/java/net/sourceforge/plantuml/png/PngIOMetadata.java)
