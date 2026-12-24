---
id: megapaint-vector
name: "MegaPaint vector"
also_known_as: []
kinds: ["vector"]
extensions: ["vek", "vlb"]
mime_types: []
platforms: ["Atari ST", "MS-DOS", "Windows"]
developers: ["TommySoftware"]
first_released: "~1989"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["megaPaintVector"]
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "specification", "samples", "reverse engineering", "documentation"]
---

# MegaPaint vector

Vector drawings from MegaPaint, a paint and drawing program by the German company TommySoftware. A `.vek` file is a drawing and a `.vlb` file is a library of symbols.

## How to recognise it

- `.vek`: begins with the byte `07` and `VEK `
- `.vlb`: begins with the byte `07` and `VLB `

Names other tools give it: `MegaPaint Vector format`, `MegaPaint Vector symbols Library`.

## Versions and variants

None recorded yet.

## What opens it

No reader was found.

## Documentation

None found.

## Samples

- TrID's definition was made from 2 files

## Original software

Demos of MegaPaint are listed on the [MegaPaint BLD](../m/megapaint-bld.md) page. Whether they can save drawings was not checked.

## Related formats

- [MegaPaint BLD](../m/megapaint-bld.md): the program's pictures, which can be read

## Technical specification

Not written yet.

## Open questions and notes

- TrID's description was made from two files.
- Other files of the program begin in the same way, with other letters. Fonts (`.fnt`) begin with the byte `07` and `FNT `.

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (MegaPaint Vector format)
