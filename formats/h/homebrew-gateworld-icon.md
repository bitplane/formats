---
id: homebrew-gateworld-icon
name: "HomeBrew / Gateworld icon"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["hic"]
mime_types: []
platforms: ["DOS"]
developers: ["HomeBrew Software"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["homeBrewIcon"]
opened_by: "nothing found"
status: researched
needs: ["specification", "samples", "reverse engineering"]
---

# HomeBrew / Gateworld icon

The small pictures from which the DOS game GateWorld builds its levels. The game is by HomeBrew Software.

## How to recognise it

Extension `.hic`. Files begin with `HomeBrew Icon File` and the byte `1A` (TrID, from 3 files).

## Versions and variants

None were found.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ModdingWiki: Gateworld](https://moddingwiki.shikadi.net/wiki/Gateworld): lists the game's files, with no layout for this one yet

## Samples

None recorded yet.

## Original software

- [GateWorld: The Home Planet](https://archive.org/details/gateworld-the-home-planet) (1993), DOS game, archive.org; only reads the format

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

The colours are in other files, `.hpa`, which begin with `HomeBrew Palette File` (TrID).

## Sources

- [dexvert: `src/format/image/homeBrewIcon.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/homeBrewIcon.js)
- <https://archive.org/details/gateworld-the-home-planet>
- Date: [archive.org: GateWorld](https://archive.org/details/gateworld-the-home-planet)
- [ModdingWiki: Gateworld](https://moddingwiki.shikadi.net/wiki/Gateworld)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (HomeBrew Icon)
