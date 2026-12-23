---
id: skencil-sk
name: "Skencil SK"
also_known_as: []
kinds: ["vector"]
extensions: ["sk"]
mime_types: []
platforms: ["Linux"]
developers: ["Bernhard Herzog"]
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: "Skencil SK"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Skencil SK

The drawing format of Skencil, a vector drawing program by Bernhard Herzog. The program was called Sketch until about 2003. Its first public version came out on 31 October 1998.

## How to recognise it

Files begin with ASCII "`##Sketch`".

## Versions and variants

The first line has a major and a minor version number. No list of versions was found.

## What opens it

| Program | What it does |
|---|---|
| UniConvertor | reads and writes; made by the sK1 Project |

This comes from an independent secondary source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [sK1 Project](https://sk1project.net/) → UniConvertor
- [Skencil](http://www.skencil.org/)

## Documentation

- [The format's model in UniConvertor's source](https://github.com/sk1-project/uniconvertor/tree/main/src/uc2/formats/sk)

## Samples

None found. The sample that the wiki lists is no longer in the project's repository.

## Original software

None recorded yet.

## Related formats

- [sK1](../s/sk1.md): the format that followed
- [Sketch](../s/sketch.md): a different program

## Technical specification

Plain ASCII text. The first line is `##Sketch` and two version numbers. Each line after that looks like a call of a Python function. `document()` comes first, then the page layout and styles, then the layers from bottom to top. Colours are three numbers from 0 to 1 for red, green and blue.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Skencil>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Skencil_SK), CC0
- <http://www.skencil.org/Doc/devguide-27.html>
- <https://github.com/sk1-project/uniconvertor>
