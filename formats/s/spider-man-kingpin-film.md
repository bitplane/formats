---
id: spider-man-kingpin-film
name: "Sega CD film of The Amazing Spider-Man vs. The Kingpin"
also_known_as: []
kinds: ["animation"]
extensions: ["bin"]
mime_types: []
platforms: ["Sega CD"]
developers: ["Sega"]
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
needs: ["date", "samples"]
---

# Sega CD film of The Amazing Spider-Man vs. The Kingpin

Films from the Sega CD version of the game The Amazing Spider-Man vs. The Kingpin. The file is a list of blocks for the memory of the video chip: tiles, palettes and two maps that say which tile goes where.

## How to recognise it

The file consists of blocks with names of four letters, among them `IVRA`, `CRAM`, `VRAM`, `AUDI`, `CEND` and `MEND`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/kingpin.rs`

## Samples

None recorded yet.

## Original software

- [The Amazing Spider-Man vs. The Kingpin](https://archive.org/details/sega_mega-cd_sega-cd), Sega CD, two versions for the USA and one for Europe, in a big collection

## Related formats

None known.

## Technical specification

Numbers have the high byte first. A block has a name (4 letters), its size with these 8 bytes (4 bytes), and data. What a block writes stays for the frames after it.

| Name | Data |
|---|---|
| `IVRA` | place in the video memory (2 bytes, a multiple of 32), then tiles. Place / 32 is the number of the first tile |
| `CRAM` | 64 colours of 2 bytes, four palettes of 16. The lowest 4 bits are red, the next green, the next blue |
| `VRAM` | place in the video memory (2 bytes, from 0xC000 to 0xEFFF), then a part of a map |
| `AUDI` | sound |
| `CEND` | the frame is ready |
| `MEND` | end of the film |

**Tile:** 8 × 8 pixels in 32 bytes, two pixels in a byte, the left one in the upper half.

**Maps.** The front map starts at 0xC000, the back map at 0xE000. Each entry has 2 bytes. A row has 32 entries, and 28 rows are shown, which gives 256 × 224 pixels.

| Bits | Meaning |
|---|---|
| 0–10 | number of the tile |
| 11 | turned over from left to right |
| 12 | turned over from top to bottom |
| 13–14 | palette |

First the back map is drawn, then the front map. Colour 0 of a tile is transparent.

**Sound:** one channel, 22,216 samples in a second. If the highest bit of a sample is set, the other 7 bits are a positive value, otherwise a negative one. The film has 10 frames in a second.

## Open questions and notes

- The tool reads the two bits for turning a tile over but doesn't use them.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
