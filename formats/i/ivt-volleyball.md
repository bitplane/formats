---
id: ivt-volleyball
name: "IVT texture (International Volleyball 2009)"
also_known_as: ["Dominet Bank Ekstraliga texture"]
kinds: ["raster", "texture"]
extensions: ["ivt"]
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

# IVT texture (International Volleyball 2009)

Textures of the games International Volleyball 2009 and Dominet Bank Ekstraliga. The pixels are plain but scrambled, and the file doesn't say how large the picture is.

## How to recognise it

There is no signature. The second byte is 0, 1, 2 or 3, and the length of the file is 8 more than a usual picture size times 3 or 4.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_IVT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_IVT.java): the head, the keys and the list of sizes

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | flags, not explained |
| 1 | 1 | which key: 0 to 3 |
| 2 | 6 | not known |
| 8 | | pixels |

Every byte from offset 8 is combined with a key by exclusive or. The key starts at offset 8 and is repeated to the end. There are four fixed keys, of 3, 5, 7 and 11 bytes, for the values 0, 1, 2 and 3. A reader needs them; they are in the source linked above.

A pixel then has 3 bytes, red, green and blue, or 4 with the opacity. Neither the size nor the number of bytes is in the known part of the head. The reader guesses them from the length of the file: 196,608 bytes of pixels, for example, are taken as 256 × 256 with 3 bytes. A few lengths fit more than one shape, and there it goes by the name of the file.

## Open questions and notes

- A search of public code found no other reader.
- The flags may hold more: the reader's source has a line, switched off, that splits them into the low 3 bits and the high 2 bits.

## Sources

- Date: no source
- [Game Extractor, `Viewer_IVT.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_IVT.java)
