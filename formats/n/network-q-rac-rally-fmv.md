---
id: network-q-rac-rally-fmv
name: "FMV film (Network Q RAC Rally Championship)"
also_known_as: ["DANI"]
kinds: ["animation"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["Magnetic Fields"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# FMV film (Network Q RAC Rally Championship)

The films of the racing game Network Q RAC Rally Championship. Squares of 4 × 4 pixels have up to 8 colours of their own, and single bits are mixed with whole bytes in one stream.

## How to recognise it

The file starts with the letters `DANI`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/qrac.rs`: a reader

## Samples

- On the disc of the first item below, in `FILES/FMV`: `EURLOGO`, `INGAME1` and others. The names have no ending

## Original software

- [Network Q RAC Rally Championship](https://archive.org/details/network-q-rac-rally-championship-cdrom), DOS, 1996, image of the CD
- [Network Q RAC Rally Championship](https://archive.org/details/nqracrally), later edition with the extra X-Miles, 2000
- [Network Q RAC Rally Championship](https://archive.org/details/nq-rally-champ), 1998
- [Network Q RAC Rally Championship](https://archive.org/details/Network_Q_RAC_Rally_Championship_Reissue_Netherlands), reissue, Netherlands

## Related formats

None known.

## Technical specification

Numbers have the high byte first, samples of 16 bits the low byte.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `DANI` |
| 4 | 2 | probably always 0x0503 |
| 6 | 2 | number of frames |
| 8 | 2 | width, a multiple of 4 |
| 10 | 2 | height, a multiple of 4 |
| 12 | 4 | probably the size of the picture buffer |
| 16 | 1 | bits of a sample, 0, 8 or 16 |
| 17 | 1 | channels |
| 18 | 2 | samples in a second |
| 20 | 4 | probably 0 |

Then come parts with a name (4 letters), the size of the data (4 bytes) and the data, in this order: `CMAP` with the colours, red, green, blue up to 255; `SNDT` with the whole sound, if there is any; a `DLTA` for each frame; `ENDA`, which has no size.

There is no rate for the pictures. The frames are spread evenly over the length of the sound. Without sound the tool shows 12 in a second.

**`DLTA`.** Bits are taken from a byte with the highest first. When none is left, the next byte of the stream is read. Whole bytes are read from the same stream, past the byte whose bits are in use. The squares of 4 × 4 go from left to right and from top to bottom:

| Bits | Meaning |
|---|---|
| 0 and 3 bits n | n + 1 colours follow as bytes, then a code for each pixel, row by row |
| 1 0 | 16 plain pixels, as bytes |
| 1 1 0 | the square stays as it was |
| 1 1 1 0 | end of a row of squares |
| 1 1 1 1 | end of the frame |

| Colours | Codes for colour 0, 1, 2 … |
|---|---|
| 1 | none |
| 2 | 0, 1 |
| 3 | 0, 10, 11 |
| 4 | 00, 01, 10, 11 |
| 5 | 00, 01, 10, 110, 111 |
| 6 | 00, 01, 100, 101, 110, 111 |
| 7 | 00, 010, 011, 100, 101, 110, 111 |
| 8 | 000 to 111 |

After each row of squares stands one of the two end codes.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Maker: [Wikipedia: Network Q RAC Rally Championship](https://en.wikipedia.org/wiki/Network_Q_RAC_Rally_Championship)
- Date: <https://en.wikipedia.org/wiki/Network_Q_RAC_Rally_Championship>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
