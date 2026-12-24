---
id: sk1
name: "SK1"
also_known_as: []
kinds: ["vector"]
extensions: ["sk1"]
mime_types: []
platforms: ["Linux", "Windows"]
developers: ["sK1 Project"]
first_released: "~2007"
date_basis: "estimate, with a sourced limit of <=2007"
registry_ids:
  just_solve: "SK1"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# SK1

sK1 format is a vector graphics format associated with sK1, a vector graphics editor for Linux.

sK1 format is based on a subset of the [Python](https://fileformats.archiveteam.org/wiki/Python) programming language. It is very similar to its predecessor, [Skencil SK](../s/skencil-sk.md).

## How to recognise it

Files begin with ASCII "`##sK1`".

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| UniConvertor | reads and writes; made by the sK1 Project |

This comes from an independent secondary source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [sK1 Project](https://sk1project.net/) → UniConvertor
- [sK1 Project](https://sk1project.net/) → sK1

## Documentation

- [The format's model in UniConvertor's source](https://github.com/sk1-project/uniconvertor/tree/main/src/uc2/formats/sk1)

## Samples

None found. The sample that the wiki lists is no longer in the project's repository.

## Original software

None recorded yet.

## Related formats

- [Skencil SK](../s/skencil-sk.md): the format it grew out of
- [SK2](../s/sk2.md): the format after it
- [sK1 palette](../s/sk1-palette.md): the palettes of the program

## Technical specification

Plain text. Each line looks like a call of a Python function and adds a setting or an object to the drawing. The [Skencil SK](../s/skencil-sk.md) page has a link to notes on the older format, which works the same way.

## Open questions and notes

- The project began in 2003, says its site. When the file format first appeared was not found.

## Sources

- Date: <https://en.wikipedia.org/wiki/SK1_(program)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SK1), CC0
- <https://sk1project.net/>
- <https://github.com/sk1-project/uniconvertor>
