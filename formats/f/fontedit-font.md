---
id: fontedit-font
name: "FONTEDIT font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["com"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["Michael J. Mefford", "PC Magazine"]
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: "FONTEDIT font"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fonteditFont"]
opened_by: "open tool"
status: researched
needs: []
---

# FONTEDIT font

A screen font for DOS inside a small program that loads it. FONTEDIT is an editor by Michael J. Mefford. PC Magazine printed it with its source on 13 September 1988, so others changed it, and there are several variants of the file.

## How to recognise it

Files made by the program as it was printed begin with `EB 33 90`, have `PC Magazine`, a small square (byte `FE`) and `Michael J. Mefford` from offset 10, and are 8,291 bytes long.

In all known variants the first byte is `EB`, the second is `32` or `33`, and the bytes `B8 10 11 CD 10` stand at 41 plus the value of the second byte.

## Versions and variants

| Variant | What is different |
|---|---|
| original | two fonts of 4,096 bytes of room each |
| changed text | another message in place of the magazine's |
| one or both bytes `90` left out | a second byte of `32`, or the text moved |
| second font left out | a shorter file |

From [Just Solve's page](http://fileformats.archiveteam.org/wiki/FONTEDIT_font), which names where each was seen.

## What opens it

| Program | What it does |
|---|---|
| Any DOS | starting the file loads the font |
| [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc-font.c) (C) | shows the font as a picture, also the second font if asked. Reads the variants |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/comloaders.py) (Python) | reads the original kind |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Just Solve the File Format Problem: FONTEDIT font](http://fileformats.archiveteam.org/wiki/FONTEDIT_font), with a link to the article in PC Magazine
- [deark: `misc-font.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc-font.c) and [monobit: `comloaders.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/comloaders.py), sources of readers

## Samples

- [Just Solve's page](http://fileformats.archiveteam.org/wiki/FONTEDIT_font) names archives with fonts

## Original software

- [Just Solve's page](http://fileformats.archiveteam.org/wiki/FONTEDIT_font) names an archive with FONTEDIT and its source

## Related formats

- [Font Mania font](../f/font-mania-font.md): the same idea, by REXXCOM

## Technical specification

From the source of deark and from Just Solve. Let `J` be the second byte of the file plus 2: that is where the program goes on. In the original it is 53.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `EB` and the distance of the jump |
| J − 3 | 1 | height of the characters |
| J + 25 | 2 | place of the font in memory, low byte first. Take off 256 to get the place in the file |
| J + 39 | 5 | `B8 10 11 CD 10`, the call that sets the font |

In the original the height is at 50 and the font begins at 99. It has 256 characters, each 8 pixels wide, with one byte for each row from the top. The highest bit is the left pixel.

**Second font.** The program calls it the template and uses it as a guide while drawing. It begins 4,096 bytes after the first, in the same layout.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Just Solve the File Format Problem: FONTEDIT font](http://fileformats.archiveteam.org/wiki/FONTEDIT_font)
- [deark: `misc-font.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc-font.c)
- [monobit: `comloaders.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/comloaders.py)
