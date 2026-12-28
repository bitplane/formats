---
id: megapaint-vector
name: "MegaPaint vector"
also_known_as: []
kinds: ["vector"]
extensions: ["vek", "vlb"]
mime_types: []
platforms: ["Atari ST", "DOS", "Windows"]
developers: ["TommySoftware"]
first_released: "1990"
date_basis: "sourced; the maker's press release says that vector drawing came with MegaPaint II Professional, for sale from February 1990"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["megaPaintVector"]
opened_by: "original software"
status: researched
needs: ["versions", "specification", "samples", "reverse engineering", "documentation"]
---

# MegaPaint vector

Vector drawings from MegaPaint, a paint and drawing program by the German company TommySoftware. A `.vek` file is a drawing and a `.vlb` file is a library of symbols.

## How to recognise it

- `.vek`: begins with the byte `07` and `VEK `
- `.vlb`: begins with the byte `07` and `VLB `

Names other tools give it: `MegaPaint Vector format`, `MegaPaint Vector symbols Library`.

## Versions and variants

MegaPaint II drew only with pixels. MegaPaint II Professional of 1990 added the vector part.

## What opens it

| Program | What it does |
|---|---|
| MegaPaint II Professional (Atari ST, closed) | the original program |
| Arabesque 2 (Atari ST, closed) | its manual has a chapter on taking over `.vek` files |

No open reader was found.

## Documentation

None found.
- [Manual of Arabesque 2](https://archive.org/details/atari-arabesque-2-manuel-francais) (French, 1996), chapter 4.10: says that `.vek` holds the vector objects of MegaPaint. It has no layout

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
- [Atari magazine, March 1990: press release of TommySoftware](https://archive.org/details/atari_acc190)
- [Manual of Arabesque 2](https://archive.org/details/atari-arabesque-2-manuel-francais)
