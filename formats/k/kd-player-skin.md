---
id: kd-player-skin
name: "KD Player skin (KDS, KDI)"
also_known_as: ["KDS", "KDI"]
kinds: ["document, catalogue or container"]
extensions: ["kds", "kdi"]
mime_types: []
platforms: ["Java ME"]
developers: ["Dmitry Knyzhov"]
first_released: "2007"
date_basis: "sourced: Wikipedia gives early 2007 for version 0.56, the first"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "original software"]
---

# KD Player skin (KDS, KDI)

The look of KD Player, a music player for mobile phones. A skin is a pair of files: `.kdi` has the pictures, and `.kds` is a text that says where they go.

## How to recognise it

A `.kds` file begins with the line `kdskin`, then `* Name:`, by a TrID definition made from 6 files. A `.kdi` file is an ordinary picture, mostly PNG.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| KD Player | uses the skins |

## Documentation

- [KD Player on Wikipedia, copy at the Wayback Machine](http://web.archive.org/web/2010/http://en.wikipedia.org/wiki/KD_Player)
- [TrID definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/k/kds.trid.xml)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The `.kds` file places the parts of the `.kdi` picture and sets the size and colour of the text. Skins are made for one size of screen. The commands of the text are not described in the sources.

## Open questions and notes

- The Wikipedia article names a guide to making skins, in Russian, on the site of the player. It was not read.

## Sources

- [KD Player on Wikipedia, copy at the Wayback Machine](http://web.archive.org/web/2010/http://en.wikipedia.org/wiki/KD_Player)
- [TrID definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/k/kds.trid.xml)
