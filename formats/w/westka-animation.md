---
id: westka-animation
name: "WESTKA animation"
also_known_as: ["W01", "WESTKA Animation/Sprite File"]
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["w01"]
mime_types: []
platforms: []
developers: ["Westka Interactive"]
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

# WESTKA animation

Moving pictures and figures (sprites) in the games of Westka Interactive, a German company.

## How to recognise it

Starts with the bytes `15 01 00 00` and the text `WESTKA Animation/Sprite File V 1.0` with a zero byte after it.

## Versions and variants

Only version 1.0 is known. The same games keep many files in one in a container with the ending `.w02` or `.def`. It starts with `15 01 00 00` too, followed by `WESTKA MultiFile/Pool File V 1.0`.

## What opens it

| Program | What it does |
|---|---|
| games by Westka Interactive | the original use |

No program that opens or converts these files was found.

## Documentation

No description of the bytes was found.

- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/w01-westka.trid.xml) of the animation, made from 73 files
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/w02-westka.trid.xml) of the container, made from 17 files

## Samples

None recorded yet.

## Original software

- [Wendy 2](https://archive.org/details/wendy-2-track-1), an image of a disc of the game
- [Agent XXL und das Geheimnis der Quadrate](https://archive.org/details/agent-xxl-und-das-geheimnis-der-quadrate) (1996)
- [Pulleralarm](https://archive.org/details/Pulleralarm) (2000), an image of a disc of the game
- [Elvis](https://archive.org/details/Elvis-DE-trgf) (2002), a packed image of a disc of the game

None was unpacked for this page, so it isn't known which of them use the format.

## Related formats

None known.

## Technical specification

| Offset | Bytes | Meaning |
|---|---|---|
| 0 | `15 01 00 00` | the same in all files |
| 4 | `WESTKA Animation/Sprite File V 1.0`, `00` | mark and version |

The bytes after the start aren't described anywhere that was found.

## Open questions and notes

- Look for `.w01` and `.w02` files on the disc of a game by the company

## Sources

- Date: no source
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/w01-westka.trid.xml)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/w/w02-westka.trid.xml)
