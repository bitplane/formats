---
id: loopy
name: "Loopy model (LOOPY)"
also_known_as: []
kinds: ["vector"]
extensions: ["loopy"]
mime_types: []
platforms: []
developers: ["Nicky Case"]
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

# Loopy model (LOOPY)

A drawing of circles and arrows that shows how things act on each other. It is made with Loopy, a web page that can also run the model.

## How to recognise it

One line of text that is a JSON list. The quotation marks are written as `%22`. The usual name is `system_model.loopy`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Loopy](https://ncase.me/loopy/) (web page, open) | the original program; version 1.1 saves and opens files |

## Documentation

- [Model.js](https://github.com/ncase/loopy/blob/2d8e13f0a006f4024f27ad1712d7f9c2c1ad7cd9/v1.1/js/Model.js): the part of Loopy that writes and reads the list
- [Loopy.js](https://github.com/ncase/loopy/blob/2d8e13f0a006f4024f27ad1712d7f9c2c1ad7cd9/v1.1/js/Loopy.js): the part that saves the file

## Samples

None recorded yet.

## Original software

- [Loopy](https://github.com/ncase/loopy/tree/2d8e13f0a006f4024f27ad1712d7f9c2c1ad7cd9): the source, in the public domain

## Related formats

None known.

## Technical specification

| Place in the list | Content |
|---|---|
| 0 | circles: number, x, y, first value, label, colour |
| 1 | arrows |
| 2 | labels: x, y, text |
| 3 | the last number that was given out |

- Texts are escaped twice, as in web addresses.
- The same list can stand in the address of the page, after `?data=`.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Model.js](https://github.com/ncase/loopy/blob/2d8e13f0a006f4024f27ad1712d7f9c2c1ad7cd9/v1.1/js/Model.js)
- [Loopy.js](https://github.com/ncase/loopy/blob/2d8e13f0a006f4024f27ad1712d7f9c2c1ad7cd9/v1.1/js/Loopy.js)
