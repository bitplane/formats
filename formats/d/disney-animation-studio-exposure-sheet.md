---
id: disney-animation-studio-exposure-sheet
name: "Disney Animation Studio exposure sheet"
also_known_as: ["XPO", "eXposure Sheet"]
kinds: ["animation"]
extensions: ["xpo"]
mime_types: []
platforms: ["DOS"]
developers: ["Walt Disney Software"]
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering"]
---

# Disney Animation Studio exposure sheet

The exposure sheet of a film made with The Animation Studio. It says which drawing is shown when, and which sound goes with it. It holds no drawings; those are in the [film](../c/cfast-disney-animation-studio.md).

## How to recognise it

The file starts with the text `XPOS`, by TrID's list, made from 3 files. The ending is `.xpo`.

## Versions and variants

The same sheet can also stand at the end of a film, `.cft`, after the last picture. That is where the layout below comes from.

## What opens it

| Program | What it does |
|---|---|
| The Animation Studio (DOS, closed) | the program itself |

## Documentation

No description by the maker was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/x/xpo-das.trid.xml)

## Samples

No `.xpo` file was found. Two films with a sheet at the end, `ARC.CFT` and `SACK-BW.CFT`, are in the DOS edition below.

## Original software

- [The Animation Studio for DOS](https://archive.org/details/STUDIO_dos) at the Internet Archive
- [The Animation Studio for DOS, another copy](https://archive.org/details/msdos_Disney_Presents_-_The_Animation_Studio_1990) (1990) at the Internet Archive
- [The Animation Studio for the Amiga](https://archive.org/details/dtas-amiga) (1991) at the Internet Archive, with its user guide
- [Disney Animation Studio](https://winworldpc.com/product/disney-animation-studio) at WinWorld

The programs were not run.

## Related formats

- [CFAST Disney Animation Studio](../c/cfast-disney-animation-studio.md): the film that the sheet belongs to
- [Disney Animation Studio secure animation](../d/disney-animation-studio-secure-animation.md): films of the same program that can only be shown

## Technical specification

Seen in two films of the DOS edition, where the sheet stands at the end. Both can be read to the last byte this way. That the `.xpo` file is the same is likely, because it starts with the same word, but no such file was at hand.

Numbers have the low byte first.

| Size | Meaning |
|---|---|
| 4 | `XPOS` |
| 4 | 12 in both films. Not known |
| 2 | number of lines |

Then for each line:

| Size | Meaning |
|---|---|
| 2 | number of the picture to show, counted from 1 |
| 1 | length of the text |
| | a text with commands for the sound, such as `!sfx "squeaks.ins"`. Most are empty |
| 1 | 0. The last line doesn't have it |

## Open questions and notes

- Whether an `.xpo` file has anything before or after the part described here
- What the number 12 means
- Whether the Amiga edition writes the numbers with the high byte first

## Sources

- Date: [the copy of 1990](https://archive.org/details/msdos_Disney_Presents_-_The_Animation_Studio_1990)
- [The Animation Studio for DOS](https://archive.org/details/STUDIO_dos), for the two films
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/x/xpo-das.trid.xml)
