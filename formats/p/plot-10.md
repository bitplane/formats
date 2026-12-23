---
id: plot-10
name: "PLOT-10"
also_known_as: []
kinds: ["vector"]
extensions: []
mime_types: []
platforms: []
developers: ["Tektronix"]
first_released: "1972"
date_basis: "sourced"
registry_ids:
  just_solve: "PLOT-10"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# PLOT-10

PLOT-10 is a set of vector-graphic commands for 1970s-era Tektronix 4010-series graphic terminals, which were mostly used as streamed data sent to such a terminal, but sometimes stored as a file format as well. They were usually used in conjunction with [FORTRAN](https://fileformats.archiveteam.org/wiki/FORTRAN) programs. These terminals differed from the more common raster-based video displays (which use bit-maps where each pixel of the screen corresponds to a group of bits in memory) in that there were no directly memory-mapped pixels, but rather, the terminal took commands to draw points, lines, and shapes in particular positions and directions, which then physically persisted on the phosphor screen without needing to be refreshed from memory; the only way to remove a shape was to clear the whole screen, making this sort of monitor unsuitable for animation.

Details on the format associated with such long-obsolete devices could be difficult to come by; as FileFormat.info puts it, "If you need this information, you really need it badly, and good luck." However, the efforts of historical archives such as the Internet Archive have made some of the original documentation accessible now.

## How to recognise it

No signature: the file is a copy of what was sent to the terminal.

## Versions and variants

There is no single file layout. Tektronix gave no rules for saving the commands, so each program made its own kind of file ([FileFormat.info](http://www.fileformat.info/format/plot10/egff.htm)).

## What opens it

| Program | What it does |
|---|---|
| GNU plotutils tek2plot | reads saved terminal files and turns them into other plotter and picture formats; not files that ask the terminal questions |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [FileFormat.info page](http://www.fileformat.info/format/plot10/egff.htm)
- [Page about PLOT-10](http://www.gaeinc.com/plot10.html)
- [Tektronix PLOT-10 user manual](https://archive.org/details/bitsavers_tektronixp0AdvancedGraphingIIUsersManualFeb82_5136332)
- [Tektronix PLOT-10 Terminal Control System user manual](https://archive.org/details/bitsavers_tektronixp0TerminalControlSystemUsersManualNov81_3038450)
- [Tektronix PLOT-10 software brochure](http://www.computerhistory.org/collections/catalog/102646117)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

A stream of control codes and coordinates for a drawing terminal. The screen has 1024 positions across. The commands move or draw to a point, write text or clear the screen.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PLOT-10>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PLOT-10), CC0
- <https://www.gnu.org/software/plotutils/manual/en/html_node/tek2plot.html>
- <https://www.fileformat.info/format/plot10/egff.htm>
- <http://www.gaeinc.com/plot10.html>
