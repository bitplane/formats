---
id: tgif
name: "Tgif"
also_known_as: []
kinds: ["vector"]
extensions: ["obj", "sym"]
mime_types: []
platforms: ["Unix"]
developers: ["William Chia-Wei Cheng"]
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["tgif"]
opened_by: "open tool"
status: researched
needs: []
---

# Tgif

A drawing from tgif, a free drawing program for Unix.

## How to recognise it

A text file. The first line starts with `%TGIF` and the version of the program. The next line starts with `state(`.

## Versions and variants

| Extension | What it holds |
|---|---|
| `.obj` | a drawing |
| `.sym` | a symbol for use in drawings |

The second value on the `state` line is the version of the file.

## What opens it

| Program | What it does |
|---|---|
| tgif | decodes the picture: the format's own program, open source; prints and exports to several formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Tgif File Format](http://bourbon.usc.edu/tgif/faq/format.html): by the author
- The file `tgif.pl` in the program's source is the full description

## Samples

- [dexvert samples: tgif](https://sembiance.com/fileFormatSamples/image/tgif/)

## Original software

- [tgif](http://bourbon.usc.edu/tgif/), still available with its source

## Related formats

None known.

## Technical specification

The file is written in the notation of the Prolog language. Each object is a name with values in brackets and ends with a full stop. Examples are `page(…)` and `text(…)`.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Tgif_(program)>
- <http://bourbon.usc.edu/tgif/faq/format.html>
