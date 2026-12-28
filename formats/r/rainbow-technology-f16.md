---
id: rainbow-technology-f16
name: "F16 video (Rainbow Technology)"
also_known_as: []
kinds: ["video"]
extensions: ["f16"]
mime_types: []
platforms: []
developers: ["Rainbow Technology"]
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
needs: ["date", "platform", "original software"]
---

# F16 video (Rainbow Technology)

Films with 15 bits for each pixel. A frame is stored plain or as changes to the last one.

## How to recognise it

The part heads start with the bytes 16 FF. The first one stands at offset 34. The start of the file has no known signature.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV EOFDEC](https://nihav.org/eofdec.html) | converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2), file `src/input/decoders/f16.rs`: a reader
- [Rainbow Technology F16](https://wiki.multimedia.cx/index.php/Rainbow_Technology_F16), at MultimediaWiki. It gives the maker as Rainbow Technology Group of America.

## Samples

- [dexvert samples: f16Video](https://sembiance.com/fileFormatSamples/video/f16Video/)

## Original software

The program was not found. The Internet Archive was searched by the name of the maker, and a web search was made.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | unknown |
| 6 | 2 | number of frames |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 2 | bits of a pixel, 15 |
| 14 | 20 | unknown |
| 34 | | parts |

A part has the bytes 16 FF, its kind (2 bytes), its size with these 8 bytes (4 bytes) and data. The tool skips other kinds than these two:

| Kind | Data |
|---|---|
| 0x7B | plain picture, 2 bytes for each pixel |
| 0x7C | changes to the last picture |

A pixel has 5 bits each for red, green and blue, red in the highest place. The first row is the top one.

**Changes.** Number of rows (2 bytes) and first row (2 bytes). For each row:

1. Number of steps (2 bytes).
2. Each step has the number of bytes to skip (2 bytes) and a number n (2 bytes). The low 15 bits of n are a length in bytes. If the highest bit is set, so many plain bytes follow. If not, one pixel (2 bytes) follows and fills this length.
3. The number of rows after this one that stay as they were (2 bytes). They are part of the number of rows. It may be missing after the last row.

## Open questions and notes

- The tool shows 12 frames in a second.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2)
