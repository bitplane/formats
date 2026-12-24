---
id: tundra
name: "TUNDRA"
also_known_as: []
kinds: ["text or character art"]
extensions: ["tnd"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["TundraDraw project"]
first_released: "<=2006"
date_basis: "sourced limit: first beta of TundraDraw, February 2006"
registry_ids:
  just_solve: "TUNDRA"
  pronom: ["fmt/1603"]
  wikidata: []
  loc: []
  dexvert: ["tundra"]
opened_by: "open tool"
status: researched
needs: []
---

# TUNDRA

A picture made of text characters, with any of 16.7 million colours for each character. It comes from TundraDraw, a drawing program whose first beta came out in February 2006.

## How to recognise it

TUNDRA files start with a byte of value 24 (decimal), followed by the ASCII string `TUNDRA24`.

Names other tools give it: `TUNDRA text-mode graphics`.

## Versions and variants

One version is known. The start of the file has the number 24, for 24-bit colour. PRONOM has it as [fmt/1603](https://pronom.nationalarchives.gov.uk/fmt/1603).

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture: marked "Yes" on its own list |
| ansilove | decodes the picture: .TND with 24-bit colour is in its documentation |
| textmode2png | separate converter |
| PabloDraw | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ansilove](https://github.com/ansilove/ansilove): its source has a reader

## Samples

- [blocktronics_block_to_the_future.zip](http://www.blocktronics.org/downloads/artpacks/blocktronics_block_to_the_future.zip) → TCF....tnd
- [dexvert samples: tundra](https://sembiance.com/fileFormatSamples/image/tundra/)

## Original software

- [TundraDraw](https://sourceforge.net/projects/tundradraw/), free software for Windows and Linux

## Related formats

- [ANSI art](../a/ansi-art.md)
- [XBIN](../x/xbin.md)

## Technical specification

The file is a list of characters. Codes in between move the cursor or change the colours. The full list is below.

What the ArchiveTeam wiki says:

### Format

More details of the format can be seen in the Ansilove source code (e.g., the function tnd in ansilove.js).

After the header, the file consists of a series of literal text characters (any that are not one of the few recognized control characters or the numeric parameters following them) and control sequences.

Most numbers are 32-bit unsigned [big-endian](https://fileformats.archiveteam.org/wiki/Endianness) integers. Color palette values are 24-bit RGB arrays.

Characters 1, 2, 4, and 6 (corresponding to Ctrl-A, Ctrl-B, Ctrl-D, and Ctrl-F) are the recognized control codes.

Character 1 is followed by two integers (32-bit) setting the new cursor position. The ArchiveTeam wiki has x first and then y, but ansilove's source reads the row first and then the column. 32 bits are rather overkill since these are setting positions on an 80 x 25 screen.

Character 2 is followed by the character to show and then the foreground color. In ansilove's source every color here takes 4 bytes: one that is skipped, then red, green, blue.

Character 4 is followed by the character to show and the background color.

Character 6 is followed by the character to show, the foreground color and the background color.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://sourceforge.net/p/tundradraw/news/>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TUNDRA), CC0
- [abydos' format list](http://snisurset.net/code/abydos/)
- <https://github.com/ansilove/ansilove>
- [dexvert: `src/format/image/tundra.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/tundra.js)
- <https://picoe.ca/products/pablodraw/>
