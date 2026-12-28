---
id: event-horizons-mov
name: "Event Horizons MOV film"
also_known_as: ["eh-mov", "Even Horizons MOV Video"]
kinds: ["animation"]
extensions: ["mov"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Event Horizons MOV film

Films for the CGA graphics card. Every frame is a copy of its memory, packed with a simple run code.

## How to recognise it

There is no real signature. The first byte is 1, the second 0 or 1. It has nothing to do with QuickTime.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV EOFDEC](https://nihav.org/eofdec.html) | converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2), file `src/input/decoders/eh_mov.rs`: a reader

## Samples

None recorded yet.

## Original software

The reader does not name the program or game. The lists of four DOS games by Event Horizon Software (DarkSpyre, Dusk of the Gods, The Summoning and Veil of Darkness) show no `.MOV` file.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 1 |
| 1 | 1 | 0: 640 × 200 pixels in black and white. 1: 320 × 200 pixels in four colours |
| 2 | 1 | number of frames |
| 3 | | frames |

**Frame.** A count (2 bytes, low byte first, up to 256) and so many byte values. These values start a run. Then the packed bytes follow, until 16,192 bytes are unpacked. A byte is written as it is. If it is one of the values in the list, another byte n follows, and the byte is written n more times.

**Picture.** The bytes 0 to 7999 are the rows 0, 2, 4 and so on, the bytes 8192 to 16,191 the rows 1, 3, 5. A row has 80 bytes. In black and white each bit is a pixel, the highest one on the left, 1 is white. In four colours each pixel has two bits, the highest ones on the left: 0 black, 1 light cyan, 2 light magenta, 3 white.

## Open questions and notes

- The tool shows 5 frames in a second.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2)
