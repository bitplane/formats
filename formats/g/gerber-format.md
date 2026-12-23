---
id: gerber-format
name: "Gerber format"
also_known_as: []
kinds: ["vector"]
extensions: ["gbr"]
mime_types: ["application/vnd.gerber"]
platforms: []
developers: ["Gerber Systems", "Ucamco"]
first_released: "1980"
date_basis: "sourced"
registry_ids:
  just_solve: "Gerber format"
  pronom: ["fmt/664"]
  wikidata: ["Q605258"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Gerber format

Gerber is the format that tells a factory what a circuit board looks like. Each layer of the board is one file: a drawing in black and white, made of lines, shapes and flashes of light.

## How to recognise it

Extension `.gbr`; many programs use others. Files usually contain `%ADD` or begin with `G04 ` (TrID).

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Standard Gerber (RS-274-D) | August 1980 | taken out of use in 2014 | [Wikipedia: Gerber format](https://en.wikipedia.org/wiki/Gerber_format) |
| Extended Gerber (RS-274X, X1) | September 1998 | | [Wikipedia: Gerber format](https://en.wikipedia.org/wiki/Gerber_format) |
| X2 | February 2014 | notes about the parts of the picture | [Wikipedia: Gerber format](https://en.wikipedia.org/wiki/Gerber_format) |
| X3 | 2020 | | [Wikipedia: Gerber format](https://en.wikipedia.org/wiki/Gerber_format) |

PRONOM: [fmt/664](https://pronom.nationalarchives.gov.uk/fmt/664).

## What opens it

| Program | What it does |
|---|---|
| [gerbv](https://github.com/gerbv/gerbv) | open source viewer: draws the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Format description on Ucamco site](https://www.ucamco.com/en/gerber)
- [Downloads of Gerber format specs and related articles](http://www.ucamco.com/downloads)

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/Gerber_format)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

A text file of short commands. `%ADD...` commands define the shapes of the light, called apertures. Others move it, draw lines and flash the shape at a point. See the specification.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Gerber_format>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Gerber_format), CC0
- <https://github.com/gerbv/gerbv>
- [Wikipedia: Gerber format](https://en.wikipedia.org/wiki/Gerber_format)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Gerber format)
