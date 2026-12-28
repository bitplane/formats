---
id: octave-figure
name: "GNU Octave figure (OFIG)"
also_known_as: []
kinds: ["vector", "scientific or geospatial"]
extensions: ["ofig"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["GNU Octave"]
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
needs: ["date", "samples", "specification"]
---

# GNU Octave figure (OFIG)

A figure saved by GNU Octave with all its parts, so that it can be opened and changed again.

## How to recognise it

No own mark is known. The file is written in one of the ways in which Octave saves data.

## Versions and variants

- Octave binary, which is the default, Octave text, HDF5 or one of the Matlab kinds, by an option when saving; it can also be packed
- a pair of files, called `mfig`: a script `.m` that opens an `.ofig`

## What opens it

| Program | What it does |
|---|---|
| [GNU Octave](https://docs.octave.org/latest/Printing-and-Saving-Plots.html) (open) | saves and opens the figure |

## Documentation

- [Printing and saving plots](https://docs.octave.org/latest/Printing-and-Saving-Plots.html) in the manual of Octave

## Samples

None recorded yet.

## Original software

- [GNU Octave](https://octave.org)

## Related formats

None known.

## Technical specification

Not described.

## Open questions and notes

- Octave looks for `.fig` first and then for `.ofig` when a name without an ending is opened.

## Sources

- Date: no source
- [Printing and saving plots](https://docs.octave.org/latest/Printing-and-Saving-Plots.html)
