---
id: rive
name: "Rive"
also_known_as: []
kinds: ["vector"]
extensions: ["riv"]
mime_types: []
platforms: []
developers: ["Rive"]
first_released: "~2020"
date_basis: "unsourced estimate"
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

# Rive

Animated drawings that can react to the user, for apps, websites and games. They are made in the Rive editor, and small libraries show them.

## How to recognise it

Begins with the text `RIVE`. The extension is `.riv`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 6 | no longer written; new libraries do not read it | [Rive](https://rive.app/docs/runtimes/advanced-topic/format) |
| 7 | the present one; it brought the State Machine, which reacts to the user | [Rive](https://rive.app/docs/runtimes/advanced-topic/format) |

There are also minor versions, which work with each other.

## What opens it

| Program | What it does |
|---|---|
| [rive-runtime](https://github.com/rive-app/rive-runtime) (C++) | the owner's own library; reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [.riv file format](https://rive.app/docs/runtimes/advanced-topic/format), Rive: the specification

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Numbers are little-endian, and many are written with a varying number of bytes. The header has the signature, two version numbers, a number for the file, and a list of the kinds of value in it. With the list, an older library can skip what it does not know.

The rest is a row of objects, such as shapes and animations. Each has the number of its kind, and pairs of a property and its value. A zero ends the object.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <https://github.com/rive-app/rive-runtime>
- <https://rive.app/docs/runtimes/advanced-topic/format>
