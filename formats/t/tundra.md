---
id: tundra
name: "TUNDRA"
also_known_as: []
kinds: ["text or character art"]
extensions: ["tnd"]
mime_types: []
platforms: []
developers: []
first_released: "~1994"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "TUNDRA"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["tundra"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# TUNDRA

TUNDRA is one of several systems for expressing text-mode graphics using text characters and control characters setting positions and colors. [ANSI Art](../a/ansi-art.md) was the main system of this sort, but a few others were invented during the BBS era.

The ansilove (and Ansilove-C and ansilove.js) open-source software can display TUNDRA among other formats.

## How to recognise it

TUNDRA files start with a byte of value 24 (decimal), followed by the ASCII string `TUNDRA24`.

Names other tools give it: `TUNDRA text-mode graphics`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture: marked "Yes" on its own list |
| ansilove | decodes the picture: .TND with 24-bit colour is in its documentation |
| textmode2png | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Ansilove](https://www.ansilove.org/)

## Documentation

None found yet.

## Samples

- [blocktronics_block_to_the_future.zip](http://www.blocktronics.org/downloads/artpacks/blocktronics_block_to_the_future.zip) → TCF....tnd
- [dexvert samples: tundra](https://sembiance.com/fileFormatSamples/image/tundra/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

More details of the format can be seen in the Ansilove source code (e.g., the function tnd in ansilove.js).

After the header, the file consists of a series of literal text characters (any that are not one of the few recognized control characters or the numeric parameters following them) and control sequences.

Most numbers are 32-bit unsigned [big-endian](https://fileformats.archiveteam.org/wiki/Endianness) integers. Color palette values are 24-bit RGB arrays.

Characters 1, 2, 4, and 6 (corresponding to Ctrl-A, Ctrl-B, Ctrl-D, and Ctrl-F) are the recognized control codes.

Character 1 is followed by two integers (32-bit) setting the new x and y cursor positions. 32 bits are rather overkill since these are setting positions on an 80 x 25 screen.

Character 2 is followed by a 24-bit RGB array to set the foreground color.

Character 4 is followed by a 24-bit RGB array to set the background color.

Character 6 is followed by two 24-bit RGB arrays to set both the foreground and background color.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TUNDRA), CC0
- [abydos' format list](http://snisurset.net/code/abydos/)
- `sources/p3/misc/ansilove.md` (survey file; public link needed) (github.com/ansilove/ansilove)
- [dexvert: `src/format/image/tundra.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/tundra.js)
