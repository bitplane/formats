---
id: speedtree-spt
name: "SpeedTree tree (SPT)"
also_known_as: ["SpeedTreeRT tree"]
kinds: ["3D model or scene"]
extensions: ["spt"]
mime_types: []
platforms: ["Windows"]
developers: ["Interactive Data Visualization"]
first_released: ">=2002"
date_basis: "sourced limit: [Wikipedia on SpeedTree](https://en.wikipedia.org/wiki/SpeedTree), first product, February 2002"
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

# SpeedTree tree (SPT)

The recipe for a tree in games that use SpeedTreeRT, for example Oblivion and Fallout 3. It does not hold the finished shape. It holds the rules for trunk, branches and leaves, and the game grows the tree from them.

## How to recognise it

The first section has the number 1000, a length and the text `__IdvSpt_02_`.

## Versions and variants

- Only the kind that starts with `__IdvSpt_02_` is described here. Later versions of SpeedTree have other files.

## What opens it

| Program | What it does |
|---|---|
| [spttools](https://github.com/anahuj/spttools/tree/fab346b4382f3f3c538939fd97fff4ef729c4824) (C, open) | turns a file into text and back; made for Oblivion |
| [libspt, proposed change 7](https://github.com/psi29a/libspt/pull/7) (C++, open) | reads the files of Oblivion and Fallout 3 and grows the tree; still a proposal in December 2026 |

## Documentation

- [FORMAT](https://github.com/anahuj/spttools/blob/fab346b4382f3f3c538939fd97fff4ef729c4824/FORMAT): list of the sections, part of spttools
- [Wikipedia, SpeedTree](https://en.wikipedia.org/wiki/SpeedTree)

## Samples

None recorded yet.

## Original software

- [Site of the maker](https://www.speedtree.com/), the present SpeedTree Modeler, for Windows and macOS. Whether it still writes `.spt` was not checked

It was not opened for this page.

## Related formats

- [Nintendo DS texture SPT ( TPS)](../n/nintendo-ds-spt.md): shares the ending and nothing else

## Technical specification

The file is a row of numbered sections. Some hold a value, others mark a start or an end.

| Number | Meaning |
|---|---|
| 1000, 1001 | start of file with the version, and its end |
| 1002 to 1003 | trunk and branches |
| 1004 to 1005 | leaves |
| 1014 | how many levels the tree has |
| 1016 | curves, as Bezier splines |

## Open questions and notes

None recorded yet.

## Sources

- [FORMAT](https://github.com/anahuj/spttools/blob/fab346b4382f3f3c538939fd97fff4ef729c4824/FORMAT)
- [Wikipedia, SpeedTree](https://en.wikipedia.org/wiki/SpeedTree)
