---
id: atari-st-paintpro-bitmap-tb1
name: "Atari ST Paintpro bitmap TB1"
also_known_as: ["Paintpro", "PPP"]
kinds: ["raster"]
extensions: ["tb1", "ppp"]
mime_types: []
platforms: ["DOS"]
developers: ["Vince Weaver"]
first_released: "1995"
date_basis: "estimate, with a sourced limit of >=1994"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["unsupported"]
opened_by: "nothing found"
status: researched
needs: ["samples"]
---

# Atari ST Paintpro bitmap TB1

A picture from Paintpro, a paint program for DOS that Vince Weaver wrote as a school student. The survey took it for an Atari ST format, because an Atari program has nearly the same name.

## How to recognise it

The file starts with `PAINTPROV5.0` or `PAINTPROV6.0`. The extension is `.ppp`; TrID also names `.tb1`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 to 4.0 | from 1992 | A text file of numbers | [author's page](http://www.deater.net/weave/vmwprod/paintpro.html) |
| 4.1 | 1994 or later | First binary form | as above |
| 5.0 | about a year later | Smaller, with a palette | as above |
| 6.0 | summer of 1996 | Smaller again | as above |

## What opens it

No open reader was found. The author's page offers DOS programs with their source.

## Documentation

- [Paintpro version 6.0 specification](http://www.deater.net/weave/vmwprod/paintpro.html), by the author of the format

## Samples

None recorded yet.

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
