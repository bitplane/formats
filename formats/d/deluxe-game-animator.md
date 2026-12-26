---
id: deluxe-game-animator
name: "Deluxe Game Animator files"
also_known_as: ["DGA", "SPIC", "COPP"]
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# Deluxe Game Animator files

Files of Deluxe Game Animator, a program for the Amiga for making moving graphics for games. There are three kinds: an animation, a list of colour changes for the Copper, the Amiga's display processor, and a scroll graphic.

## How to recognise it

By TrID's lists:

| What it is | Start |
|---|---|
| animation | two bytes 0, then `ANIM` and a byte 0 at 4 |
| Copper list | `COPPV1.0` |
| scroll graphic | `SPICV3.0` |

No ending is known. Don't take the first one for the common [Amiga animation](../i/iff-anim.md), which has `FORM` at the start and `ANIM` at 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Deluxe Game Animator (Amiga, closed) | the program itself |

## Documentation

No description was found.

- [TrID's definition of the animation](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dga-anim.trid.xml)
- [TrID's definition of the Copper list](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dga-copper-10.trid.xml)
- [TrID's definition of the scroll graphic](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dga-spic-30.trid.xml)

## Samples

None recorded yet.

## Original software

- [Deluxe Game Animator 3.0, demo, German](https://archive.org/details/Deluxe-Game-Animator_v3.0_demo_19xx_-_DE) at the Internet Archive, a disk image

It was not opened for this page.

## Related formats

None known.

## Technical specification

Only the first bytes are known.

## Open questions and notes

- The layouts. The demo disk may have examples

## Sources

- Date: no source
- [TrID's definition of the animation](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dga-anim.trid.xml)
- [TrID's definition of the Copper list](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dga-copper-10.trid.xml)
- [TrID's definition of the scroll graphic](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dga-spic-30.trid.xml)
