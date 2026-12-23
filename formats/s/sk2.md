---
id: sk2
name: "SK2"
also_known_as: []
kinds: ["vector"]
extensions: ["sk2"]
mime_types: []
platforms: ["Linux", "Windows", "Mac OS X"]
developers: ["sK1 Project"]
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
needs: ["date", "samples"]
---

# SK2

The drawing format of sK1 2.0, a free drawing program. It followed [SK1](../s/sk1.md). UniConvertor uses it as the go-between when it turns one drawing format into another.

## How to recognise it

| Beginning | Kind |
|---|---|
| `##sK1 2 ` | the normal text form |
| `<!-- sK1 2 ` | a form inside an XML file |

## Versions and variants

The XML form has a picture that other programs can show, and the drawing itself after the line `<!-- Encapsulated SK2`.

## What opens it

| Program | What it does |
|---|---|
| [UniConvertor](https://github.com/sk1-project/uniconvertor) (open source, Python) | reads and writes; made by the sK1 Project |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [sk2_format_details.txt](https://github.com/sk1-project/uniconvertor/blob/main/docs/sk2_format_details.txt), the maker's notes

## Samples

None found yet.

## Original software

- [UniConvertor](https://github.com/sk1-project/uniconvertor) and [sK1](https://sk1project.net/), both free

## Related formats

- [SK1](../s/sk1.md) and [Skencil SK](../s/skencil-sk.md): the formats before it

## Technical specification

Lines of Python commands, such as `obj(...)` to start an object and `set(...)` to give it a value. Objects stand inside each other: page, layer, group, shape. Colours are lists, for example `['CMYK', [0.0, 0.0, 0.0, 0.9], 1.0, '90% Black']`, with the last two items for opacity and name. A fill can be a colour, a gradient or a pattern.

## Open questions and notes

UniConvertor 2.0 runs each line as a Python command. A file from an unknown source could therefore run other code.

## Sources

- <https://github.com/sk1-project/uniconvertor/blob/main/docs/sk2_format_details.txt>
- <https://github.com/sk1-project/uniconvertor/blob/main/src/uc2/sk2const.py> and [sk2_filters.py](https://github.com/sk1-project/uniconvertor/blob/main/src/uc2/formats/sk2/sk2_filters.py) (copyright 2015)
- Date: no source for the first version
