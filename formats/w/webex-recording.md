---
id: webex-recording
name: "WebEx recording"
also_known_as: ["WRF", "WOTF", "WOT"]
kinds: ["video"]
extensions: ["wrf", "wot"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["WebEx", "Cisco"]
first_released: "<=2009"
date_basis: "sourced limit: the date of the saved player for the Mac, 9 December 2009"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# WebEx recording

A recording of what happened on a screen in a meeting with WebEx, with speech. It holds drawing commands and pieces of pictures instead of whole pictures.

## How to recognise it

The letters `WOTF` at the start.

## Versions and variants

- Version 0x0600 is described here
- `.arf` files are another format

## What opens it

| Program | What it does |
|---|---|
| [dexvert](https://github.com/Sembiance/dexvert) | converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- dexvert, [`webExRecording.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2avi/webExRecording/webExRecording.txt): description, with a reader beside it whose file says it was written by an AI program

## Samples

None recorded yet.

## Original software

- [WebEx Player for Mac OS X on PowerPC](https://web.archive.org/web/20100116163526/http://welcome.webex.com/client/T26L/mac/powerpc/webexplayer_ppc.dmg), December 2009 (archived copy, 1,593,017 bytes), from the maker's [download page](https://web.archive.org/web/20091221121644/http://www.webex.com:80/downloadplayer.html)

No saved copy of the player for Windows was found.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `WOTF` |
| 4 | 4 | version, 0x600 |
| 8 | 4 | size of the file |
| 12 | 4 | length in 1/100 second |
| 16 | 4 | unknown |
| 20 | 4 | unknown, 0 |
| 24 | 4 | number of sections |
| 28 | 4 | number of blocks |
| 32 | 2 | size of the title |
| 34 | 2 | size of the description |
| 36 | | title, description |

If the number of sections isn't 0, a table follows: size (4), 0 (4) and as many bytes as the size says.

**Block:** 7 (1), length in 1/100 second (4), size of the data (4), 1 (1), 0 or 1 (1), 25 bytes 0, data.

**Record** in a block: a byte, milliseconds since the record before (2), size (2). The lower half of the byte is the kind, 1 for the screen and 2 for sound. The upper half is added to the size as bits 16 to 19.

**Screen.** The data starts with the unpacked size (4). If it is 0, the commands follow as they are. Else they are packed with Deflate, with this frame: 0x1F 0x8B 8 0, 2 bytes, the packed data, CRC-32 (4), unpacked size (4). It is like gzip without the field for the time.

A command has its number (1), its size with this head (4), an owner (4) and data:

| Command | Data |
| --- | --- |
| 0x01 | about people in the meeting |
| 0x02 | width (2), height (2) of the screen |
| 0x0C, 0x10, 0x2A, 0x93 | control, nothing to draw |
| 0x14 | place of the pointer x (2), y (2) |
| 0x19 | normal pointer of the system |
| 0x1A, 0x1B | number of a stored pointer: 0x1A black and white, 0x1B colour |
| 0x1E | store an area: number (1), count (2), then left, top, right, bottom (2 each) |
| 0x1F | store a picture, see below |
| 0x20 | store a brush: number, x, y, style (0 plain, 2 lines, 3 pattern), kind of lines, red, green, blue, 8 bytes of pattern |
| 0x22 | store a colour: number, red, green, blue |
| 0x24, 0x25 | store a pointer: number (1), its point x, y (2 each), width, height (2 each), AND part, XOR part |
| 0x33 | fill an area |
| 0x35 | draw a stored picture |

**Stored picture:** bank (1), width (2), height (2), bits of a pixel (1), size (4), number (1), packing (1), data. Packing 0 is plain, 1 is a JPEG file, 2 is packed as above. Plain pictures are like those in BMP: rows from the bottom up, filled to a multiple of 4 bytes, with 16 (5 bits each), 24 or 32 bits in the order blue, green, red.

**0x33:** 2 × 2 bytes that are 0, x, y, width, height (2 each), way of drawing (1, 0xF0 for a plain fill), front colour, back colour, brush, 3 bytes, area, 0 (1 each).

**0x35:** 2 × 2 bytes, number and bank of the picture (1 each), x, y, width, height (2 each), way of drawing (1, 0xCC for a plain copy), front and back colour (1 each), x and y in the picture (2 each), a byte, area (1).

Areas include left and top but not right and bottom. Drawing happens only inside the area. The pointer lies over the picture: (pixel AND first part) XOR second part. Its AND part has a bit for each pixel in rows of a multiple of 2 bytes, from the bottom up. The XOR part is the same for 0x24. For 0x25 it has 24 bits for a pixel in rows of a multiple of 4 bytes.

**Sound:** 0xCD 0xAB, size (2), number n of slots (2), length in milliseconds (2), 0 (2), n × 2 bytes to ignore, then the slots of 30 milliseconds: number of channels (2), then for each its number, packing (1 is G.723.1), size, start in the slot and 0 (2 each), then the packed speech with 8000 samples in a second.

## Open questions and notes

- This rests on one description. No search for a second one was made.
- The description lists many small fields whose meaning isn't known.

## Sources

- Date: [`webexplayer_ppc.dmg`](https://web.archive.org/web/20100116163526/http://welcome.webex.com/client/T26L/mac/powerpc/webexplayer_ppc.dmg), 9 December 2009 (archived copy)
- Maker: <https://en.wikipedia.org/wiki/WebEx>
- [`webExRecording.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2avi/webExRecording/webExRecording.txt)
