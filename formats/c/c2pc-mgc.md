---
id: c2pc-mgc
name: "C2PC overlay"
also_known_as: ["MGC", "C2PC Magic"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["mgc"]
mime_types: []
platforms: ["Windows"]
developers: ["Inter-National Research Institute", "Northrop Grumman"]
first_released: "<=1999"
date_basis: "sourced limit: a thesis of 1999 describes the program and its overlay files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "documentation"]
---

# C2PC overlay

Drawings of C2PC, a map program of the US Marine Corps, later sold by Northrop Grumman. They are text files with lines, shapes, signs and tactical lines, to be laid over a map.

## How to recognise it

- The file is text. It starts with lines of the form `name: value`, followed by blocks of a word and curly brackets

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| [FME](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/mgc/mgc.htm) | commercial converter, reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/mgc/mgc.htm) and [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/mgc/Feature_Representation.htm)
- [The TeleEngineering Toolkit Software Reference Manual](https://archive.org/details/DTIC_ADA471784), US Army, August 2007, section on C2PC: this other program reads and writes MGC files, one for each layer of a map
- [Fire Support Planning System](https://archive.org/details/firesupportplann1094526548), a thesis of the Naval Postgraduate School, September 1999: the history of C2PC

## Samples

None recorded yet.

## Original software

C2PC, short for Command and Control Personal Computer, for Windows NT. It began in 1994 at the Inter-National Research Institute and was then taken up by the US Marine Corps. No copy was found.

## Related formats

- [FalconView drawing](../f/falconview-drawing.md), drawings of another map program

## Technical specification

The head is a list of lines with a name, a colon and a value. The shapes follow. Each has the name of its type and a block in curly brackets with its settings. A setting takes one line, a fixed number of lines given by its name, or a block of its own.

| Type | Shape |
|---|---|
| `Symbol` | sign at one point |
| `Line` | two points |
| `Polyline` | many points, perhaps closed |
| `TacticalLine` | line with a military meaning, two points |
| `Ellipse`, `Circle`, `Triangle`, `Rectangle` | as named; a rectangle can have round corners |
| `Sector` | piece of a ring between two angles |

There are settings for colours of line, filling, edge, text and background, for line style and width, font, label, visibility and blinking. Their exact names in the file are not known.

## Open questions and notes

None.

## Sources

- Date: [Fire Support Planning System](https://archive.org/details/firesupportplann1094526548) (1999)
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/mgc/mgc.htm)
- [on its shapes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/mgc/Feature_Representation.htm)
- [The TeleEngineering Toolkit Software Reference Manual](https://archive.org/details/DTIC_ADA471784)
