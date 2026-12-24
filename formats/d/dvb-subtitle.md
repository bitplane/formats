---
id: dvb-subtitle
name: "DVB subtitles"
also_known_as: ["DVB bitmap subtitles", "EN 300 743"]
kinds: ["raster", "video"]
extensions: ["sub"]
mime_types: ["image/vnd.dvb.subtitle"]
platforms: []
developers: ["ETSI", "DVB Project"]
first_released: "1997"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# DVB subtitles

Subtitles of European digital television, sent as pictures. A page has rectangles ("regions") on the screen; in these stand small pictures with 4, 16 or 256 colours, packed by run lengths. Lines are stored in two fields, first the even and then the odd ones.

## How to recognise it

Each part ("segment") begins with the byte 0F, then a type from 10 to 16 or 80 (hexadecimal). In a television stream the data begin 20 00 0F.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| ETS 300 743, September 1997 | First edition | the history in the standard |
| 1.2.1 (2002) to 1.5.1 (2014) | Not compared for this page | the history in the standard |
| 1.6.1, October 2018 | Pictures without fields, packed as in PNG; a second kind of colour table | the standard |

## What opens it

| Program | What it does |
|---|---|
| FFmpeg | shows and writes them; public source |
| Subtitle Edit | reads them from a television stream and turns them into text or pictures; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ETSI EN 300 743, version 1.6.1](https://www.etsi.org/deliver/etsi_en/300700_300799/300743/01.06.01_60/en_300743v010601p.pdf): the full standard, free to read.
- [FFmpeg's reader](https://github.com/FFmpeg/FFmpeg/blob/fac5d38b6a1dabff36d4d5a0211c0c152f187308/libavcodec/dvbsubdec.c): a complete reader, except for the forms that are new in 1.6.1. Some of the project's commits are marked as written with an AI tool.
- [Subtitle Edit's readers](https://github.com/SubtitleEdit/subtitleedit/tree/be1250fa2fa67877a2eb290c6433ff5d8f119676/src/libse/ContainerFormats/TransportStream): a second reader, one file for each kind of segment. Its repository has a file for Copilot, and some commits are marked as written with an AI tool.
- [ETSI TS 102 728](https://www.etsi.org/deliver/etsi_ts/102700_102799/102728/01.01.01_60/ts_102728v010101p.pdf): gives the ending `sub` for a file with such subtitles, in a list of types for programs on television sets.
- [Registration of `image/vnd.dvb.subtitle`](https://www.iana.org/assignments/media-types/image/vnd.dvb.subtitle): 2011, points to the document above.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the standard, compared with FFmpeg's reader. All numbers have the high byte first.

In a television stream the data of a packet are 20 00, any number of segments, then FF.

**Segment**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 1 | 0F |
| 1 | 1 | Type, in hexadecimal: 10 page, 11 region, 12 colour table, 13 object, 14 display, 15 depth for 3D, 16 other colour table, 80 end of the set |
| 2 | 2 | Number of the page |
| 4 | 2 | Length of what follows |

**Display (14).** Version (4 bits), window flag (1 bit), 3 bits free, then width − 1 and height − 1 (2 bytes each). With the window flag, first and last x and first and last y follow (2 bytes each). Without this segment the screen has 720×576 pixels.

**Page (10).** Seconds until it goes away (1 byte), version (4 bits), state (2 bits: 0 change, 1 complete again, 2 new), 2 bits free. Then for each region: number (1 byte), a free byte, x, y (2 bytes each).

**Region (11)**

| Size | Meaning |
| --- | --- |
| 8 bits | Number of the region |
| 4, 1, 3 bits | Version; flag: fill the region first; free |
| 16, 16 bits | Width, height |
| 3, 3, 2 bits | Depth a reader must have; depth of the region: 1 is 2-bit, 2 is 4-bit, 3 is 8-bit; free |
| 8 bits | Number of the colour table |
| 8, 4, 2, 2 bits | Fill colour for depth 8, 4 and 2; free |

Then for each object: its number (16 bits), kind (2 bits: 0 picture, 1 character, 2 text), where it comes from (2 bits: 0 the stream), x (12 bits), 4 bits free, y (12 bits). Kinds 1 and 2 also have a foreground and a background colour (1 byte each).

**Colour table (12).** Number (8 bits), version (4 bits), 4 free. Then for each entry: its number (8 bits); three flags, for the table of 4, 16 and 256 colours; 4 bits free; a flag for full size. With full size, Y, Cr, Cb and T follow with a byte each. Without it they have 6, 4, 4 and 2 bits, and these are the highest bits of the value. T is transparency: 0 is solid. Y = 0 means fully transparent, whatever T says. Colours without an entry come from fixed tables in clause 10 of the standard.

**Object (13).** Number (16 bits), version (4 bits), form (2 bits), a flag, 1 bit free. With the flag set, pixels with number 1 leave alone what is below them.

| Form | What follows |
| --- | --- |
| 0 | Length of the first field (2 bytes), length of the second (2 bytes), then both fields. The first has lines 0, 2, 4…, the second lines 1, 3, 5…. If the second length is 0, the first field is used for both. A zero byte may follow to make the length even |
| 1 | Number of characters (1 byte), then 16-bit character codes |
| 2 | Width, height, length (2 bytes each), then data as in PNG: filtered lines, packed with zlib. New in 1.6.1 |

**Field.** A row of blocks, each with a type byte (in hexadecimal):

| Type | Block |
| --- | --- |
| 10, 11, 12 | Pixels with 2, 4 or 8 bits, packed as below |
| 20 | 2 bytes: which of 16 colours to use for each 2-bit value |
| 21 | 4 bytes: which of 256 colours to use for each 2-bit value |
| 22 | 16 bytes: which of 256 colours to use for each 4-bit value |
| F0 | End of the line; go on at the left edge, two lines down |

**Packing.** Bits are read from the highest down. After the end code the rest of the byte is skipped. L is a number in the code, C a colour.

| 2-bit codes | Meaning |
| --- | --- |
| 01, 10, 11 | One pixel of this colour |
| 00 1 LLL CC | L + 3 pixels of C (3 to 10) |
| 00 01 | One pixel of colour 0 |
| 00 00 01 | Two pixels of colour 0 |
| 00 00 10 LLLL CC | L + 12 pixels (12 to 27) |
| 00 00 11 LLLLLLLL CC | L + 29 pixels (29 to 284) |
| 00 00 00 | End |

| 4-bit codes | Meaning |
| --- | --- |
| 0001 to 1111 | One pixel of this colour |
| 0000 0 LLL, L not 0 | L + 2 pixels of colour 0 (3 to 9) |
| 0000 10 LL CCCC | L + 4 pixels (4 to 7) |
| 0000 1100 | One pixel of colour 0 |
| 0000 1101 | Two pixels of colour 0 |
| 0000 1110 LLLL CCCC | L + 9 pixels (9 to 24) |
| 0000 1111 LLLLLLLL CCCC | L + 25 pixels (25 to 280) |
| 0000 0000 | End |

| 8-bit codes, in hexadecimal | Meaning |
| --- | --- |
| 01 to FF | One pixel of this colour |
| 00, then 01 to 7F | That many pixels of colour 0 |
| 00, then 80 + L, then a colour | L pixels of this colour |
| 00 00 | End |

## Open questions and notes

- The registered type points to a document that allows such files but doesn't require them. No description of a separate `sub` file beyond that was found; the same ending is used by several other kinds of subtitles.
- FFmpeg's reader takes any run length after 80 in the 8-bit codes; the standard allows only 3 to 127.

## Sources

- [ETSI EN 300 743, version 1.6.1](https://www.etsi.org/deliver/etsi_en/300700_300799/300743/01.06.01_60/en_300743v010601p.pdf)
- [FFmpeg's reader](https://github.com/FFmpeg/FFmpeg/blob/fac5d38b6a1dabff36d4d5a0211c0c152f187308/libavcodec/dvbsubdec.c)
- [Subtitle Edit's readers](https://github.com/SubtitleEdit/subtitleedit/tree/be1250fa2fa67877a2eb290c6433ff5d8f119676/src/libse/ContainerFormats/TransportStream)
- [ETSI TS 102 728](https://www.etsi.org/deliver/etsi_ts/102700_102799/102728/01.01.01_60/ts_102728v010101p.pdf)
- [Registration of `image/vnd.dvb.subtitle`](https://www.iana.org/assignments/media-types/image/vnd.dvb.subtitle)
