---
id: sdedit-diagram
name: "Quick Sequence Diagram Editor diagram (SD)"
also_known_as: []
kinds: ["vector"]
extensions: ["sd"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer"]
---

# Quick Sequence Diagram Editor diagram (SD)

A UML sequence diagram written as text: objects and the messages between them. The program draws the picture while the text is typed.

## How to recognise it

There is no mark. The file is text.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Quick Sequence Diagram Editor](https://github.com/sdedit/sdedit/tree/df3d33be946179ac6233b19225acc904260f67db) (Java, source on GitHub) | the program itself; it also turns files into PDF, PostScript, SVG and PNG |

## Documentation

- [Entering text](https://sdedit.sourceforge.net/enter_text/): the maker's description of the language
- [Command line](https://sdedit.sourceforge.net/command_line/index.html): turning files into pictures

## Samples

None recorded yet.

## Original software

- [Quick Sequence Diagram Editor](https://github.com/sdedit/sdedit/tree/df3d33be946179ac6233b19225acc904260f67db), source

## Related formats

- [Xerox PrePress font](../x/xerox-prepress-font.md): another `.sd`

## Technical specification

First come the objects, one on each line, with name, type and flags. An empty line ends them. Then come the messages in the form `<caller>[<s>]:<answer>=<callee>[m].<message>`. An object of the type `Actor` is drawn as a person.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Entering text](https://sdedit.sourceforge.net/enter_text/)
- [Command line](https://sdedit.sourceforge.net/command_line/index.html)
