---
id: paintpro-dos
name: "Paintpro (DOS)"
also_known_as: ["Paintpro", "PPP"]
kinds: ["raster"]
extensions: ["tb1", "ppp"]
mime_types: []
platforms: ["DOS"]
developers: ["Vince Weaver"]
first_released: "1992"
date_basis: "sourced: the author's page; the text form of 1992, the binary form came in 1994 or later"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: []
---

# Paintpro (DOS)

A picture from Paintpro, a paint program for DOS that Vince Weaver wrote as a school student. An [Atari ST program](../p/paintpro.md) has nearly the same name.

## How to recognise it

The file starts with `PAINTPROV5.0` or `PAINTPROV6.0`. The extension is `.ppp`; TrID also names `.tb1`, which the author's game TB1 uses.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 to 4.0 | from 1992 | A text file of numbers | [author's page](http://www.deater.net/weave/vmwprod/paintpro.html) |
| 4.1 | 1994 or later | First binary form | as above |
| 5.0 | about a year later | Smaller, with a palette | as above |
| 6.0 | summer of 1996 | Smaller again | as above |

## What opens it

Paintpro and the author's DOS programs, which he offers with their source. No other reader was found.

## Documentation

- [Paintpro version 6.0 specification](http://www.deater.net/weave/vmwprod/paintpro.html), by the author of the format

## Samples

- In the author's repository, version 6.0: [`XMASOPEN.PPP`](https://github.com/deater/dos_programs/blob/d29eefc00d6b1a0e50c9a731bba8b73f667197e3/xmas/XMAS96/XMASOPEN.PPP) (2,343 bytes), [`SHEPHERD.PPP`](https://github.com/deater/dos_programs/blob/d29eefc00d6b1a0e50c9a731bba8b73f667197e3/xmas/XMAS96/SHEPHERD.PPP) (5,421 bytes), [`TBGORG.PPP`](https://github.com/deater/dos_programs/blob/d29eefc00d6b1a0e50c9a731bba8b73f667197e3/paintpro.v6/TBGORG.PPP) (17,952 bytes)
- Version 5.0: [`SHIPS.TB1`](https://github.com/deater/dos_programs/blob/d29eefc00d6b1a0e50c9a731bba8b73f667197e3/games/TB1/SHIPS.TB1) (4,182 bytes), [`TBSOBJ.TB1`](https://github.com/deater/dos_programs/blob/d29eefc00d6b1a0e50c9a731bba8b73f667197e3/games/TB1/TBSOBJ.TB1) (4,233 bytes), pictures of his game TB1
- Text files of numbers, in the folder of version 5.0: [`TANKS.PPO`](https://github.com/deater/dos_programs/blob/d29eefc00d6b1a0e50c9a731bba8b73f667197e3/paintpro.v5/TANKS.PPO) (748 bytes), [`SANTA.PRO`](https://github.com/deater/dos_programs/blob/d29eefc00d6b1a0e50c9a731bba8b73f667197e3/paintpro.v5/SANTA.PRO) (953 bytes), [`SAMPLE.PPO`](https://github.com/deater/dos_programs/blob/d29eefc00d6b1a0e50c9a731bba8b73f667197e3/paintpro.v5/SAMPLE.PPO) (6,406 bytes). They begin with the word `PARTIAL`

## Original software

- [Paintpro utilities](http://www.deater.net/weave/vmwprod/paintpro.html) for DOS, with source, offered by the author

## Related formats

- [PaintPro](../p/paintpro.md): the Atari ST program with nearly the same name, not related

## Technical specification

From the author's description of version 6.0. Pairs of numbers below 4,096 are stored as 12 bits each in 3 bytes.

- `PAINTPRO` and `V6.0`
- width and height, 3 bytes
- number of colours and a zero, 3 bytes
- the palette, 3 bytes per colour
- pairs of a colour and a count, 3 bytes each, row by row from the top

A count can run on to the next row. Numbers over 2,048 are single pixels: two of them fit in one pair.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Paintpro specification](http://www.deater.net/weave/vmwprod/paintpro.html) (version 4.1 dates from 1994 or later, 5.0 from "about a year later", 6.0 from the summer of 1996)
- [Paintpro version 6.0 specification](http://www.deater.net/weave/vmwprod/paintpro.html)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Paintpro bitmap (v5.0)`, `Paintpro bitmap (v6.0)`
