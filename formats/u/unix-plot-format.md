---
id: unix-plot-format
name: "UNIX Plot Format"
also_known_as: []
kinds: ["vector"]
extensions: []
mime_types: []
platforms: []
developers: []
first_released: "~1975"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "UNIX Plot Format"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification", "samples"]
---

# UNIX Plot Format

The UNIX Plot Format is a vector graphics format used in the `plot` command of some versions of UNIX-type operating systems. It consists of a series of plotting instructions, each of which is an [ASCII](https://fileformats.archiveteam.org/wiki/ASCII) letter followed by binary information (of [endianness](https://fileformats.archiveteam.org/wiki/endianness) that is machine-dependent). A point is specified by four bytes representing two signed integers for the x and y values, deemed to be in a square field starting at (0, 0) and extending (depending on system version) to either (2048, 2048), (3120, 3120), or (4096, 4096).

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GNU plotutils plot | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Format description](http://www.lehman.cuny.edu/cgi-bin/man-cgi?plot+1)
- [The GNU Graphics Utilities](http://www.math.utah.edu/docs/info/graphics_1.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/UNIX_Plot_Format), CC0
- <https://www.gnu.org/software/plotutils/manual/en/html_node/plot.html>
