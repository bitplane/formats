---
id: stella-model
name: "STELLA model"
also_known_as: ["iThink model", "High Performance Systems STELLA"]
kinds: ["vector", "document, catalogue or container"]
extensions: ["stm", "itm", "stmx", "itmx"]
mime_types: []
platforms: ["Classic Mac OS", "macOS", "Windows"]
developers: ["High Performance Systems", "isee systems"]
first_released: "<=2005"
date_basis: "sourced limit: a model with the ending .stm, uploaded on 13 June 2005"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "reverse engineering"]
---

# STELLA model

Models of STELLA, a program in which a system is modelled by drawing it. Four building blocks make the picture: stocks are boxes, flows are pipes, converters are circles and connectors are curved arrows. The program then runs the drawn model as a simulation. It was also sold as iThink.

## How to recognise it

An older model, `.stm`, starts like this:

| Offset | Bytes |
|---|---|
| 0 | in one model `07 00 07 03 80 00`; only the 00 at offset 1 is the same in all files |
| 6 | `00 80 FA D5 FA DE` |
| 12 | in the same model `STL2` |
| 16 | `STM2` |
| 128 | a list of names, starting with `Book`, `C_String` and `Print_Setup` |

These bytes come from TrID's list, made from 20 files, and from the sample linked below. TrID calls the format "State Transition Diagram model (Prosa)" and names the maker of another program. That name is wrong: the sample is described by its author as a STELLA model and has exactly those bytes. [Prosa](https://en.wikipedia.org/wiki/Prosa_UML_Modeller) keeps its diagrams as plain text.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| STELLA (Windows, macOS, closed) | the maker's own program, still sold |

## Documentation

No description was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/stm.trid.xml), from 20 files, under the wrong name
- [STELLA](https://en.wikipedia.org/wiki/STELLA_%28programming_language%29) on Wikipedia

## Samples

- [A model of radioactive decay, version 2](https://serc.carleton.edu/details/files/2608.html), 705 kB, at SERC, Carleton College
- [Version 1 of the same model](https://serc.carleton.edu/details/files/2607.html), 589 kB

## Original software

- [STELLA 9.1.3](https://archive.org/details/stella-9.1.3), isee systems, March 2010, for Windows

It was not opened for this page.

## Related formats

None known.

## Technical specification

In the sample the names at offset 128 stand in a table. After each name come two zero bytes, a number that counts up from 1, and one more number of 1 or 2, perhaps a version. Some of the names are `Scene`, `Drawing_Model`, `Draw_Specs`, `Model` and `Simulation_Model`. They look like the names of classes in the program. What follows the table isn't known.

## Open questions and notes

- Wikipedia names four endings: `.stm`, `.stmx`, `.itm` and `.itmx`. Whether a file with one of the other three starts in the same way wasn't checked.
- There was a Macintosh version early on: Wikipedia lists a paper of 1987 with the title "Simulation Modeling on the Macintosh Using STELLA".

## Sources

- Date: [the sample's page](https://serc.carleton.edu/details/files/2608.html). STELLA itself was first shown [in 1985](https://en.wikipedia.org/wiki/STELLA_%28programming_language%29)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/stm.trid.xml)
