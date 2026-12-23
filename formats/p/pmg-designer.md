---
id: pmg-designer
name: "PMG Designer"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["pmd"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Henryk Karpowicz"]
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "PMG Designer"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pmd"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# PMG Designer

PMG Designer is a graphics program for the Atari line of computers. It was written by Henryk Karpowicz.

## How to recognise it

All known `.pmd` files begin with `0xF0EDE4`

Names other tools give it: `PMG Designer bitmap`.

## Versions and variants

Only one form is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads; guesses whether pairs of sprites are combined for more colours, since the file doesn't say; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [PMG Designer v1.5](http://atarionline.pl/v01/index.php?ct=utils&sub=2.%20Grafika&tg=PMG%20Designer)

## Samples

- [dexvert samples: pmd](https://sembiance.com/fileFormatSamples/image/pmd/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

A sheet of player and missile shapes, the sprites of the Atari 8-bit computers. After the signature come four colours, the number of sprites (1 to 4), two numbers that multiply to the number of shapes, and the height (up to 48). The shapes follow from offset 11, one byte for each row. From [RECOIL's `recoil.fu`, line 17284](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17284).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PMG_Designer), CC0
- [recoil: `recoil.fu` line 17284](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17284)
