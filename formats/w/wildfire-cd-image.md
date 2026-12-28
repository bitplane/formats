---
id: wildfire-cd-image
name: "Wildfire picture (.cd)"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["cd"]
mime_types: []
platforms: ["Windows"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Wildfire picture (.cd)

Pictures with 256 colours of a Windows game that Game Extractor calls "Wildfire". They lie in an archive with the ending `.bin`.

## How to recognise it

The letters `CD` stand at offset 64, after the name of the picture.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's archive and shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_BIN_25_CD_CD.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_25_CD_CD.java): the header, the palette and the pixels

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "Wildfire". Several games have the word in their name, but none could be tied to these pictures. No site of the maker is known.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 64 | name, filled up with zeros |
| 64 | 2 | `CD` |
| 66 | 4 | length of the rest, counted from offset 64 |
| 70 | 2 | width |
| 72 | 2 | height |
| 74 | 8 | meaning not known |
| 82 | 7 | 0 |
| 89 | 4 | width + 1 |
| 93 | 4 | height + 1 |
| 97 | 510 | palette: 255 colours, 2 bytes each |
| 607 | width × height | pixels, one byte each, top row first |

A colour has 5 bits each for red (bits 10 to 14), green (5 to 9) and blue (0 to 4). The highest bit isn't used. The palette has no entry for the pixel value 255.

## Open questions and notes

- The maker of the game and its year weren't found.
- A search of public code found no other reader.

## Sources

- Date: no source
- [Game Extractor, `Viewer_BIN_25_CD_CD.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_25_CD_CD.java)
