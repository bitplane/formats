---
id: murder-film
name: "FILM (Murder, Amiga)"
also_known_as: ["Murder FILM", "IFF FILM"]
kinds: ["animation"]
extensions: ["film"]
mime_types: []
platforms: ["Amiga"]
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
needs: ["date", "developer", "samples", "original software"]
---

# FILM (Murder, Amiga)

Films of a game with the name Murder for the Amiga. They are IFF files of the seldom used kind `LIST`: the properties of picture and sound stand once at the start, and each frame is a pair of an `ILBM` and an `8SVX`.

## How to recognise it

The file starts with the letters `LIST`, and `FILM` stands at offset 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/mfilm.rs`: a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the high byte first, and parts are built as in every IFF file: name (4 letters), size of the data (4 bytes), data.

1. `LIST`, size, `FILM`. The rest of the file lies inside
2. some parts `PROP` with a kind of 4 letters:
   - `ILBM` holds `BMHD` and `CMAP` as in [ILBM](../i/ilbm.md). There are 1 to 6 planes and no packing
   - `8SVX` holds `VHDR` and `CHAN`. In `VHDR` the first number (4 bytes) is the number of samples for one frame, the second is 0, and at 12 stand the samples in a second (2 bytes). `CHAN` is 2 or 4 for one channel, 6 for two
   - `LIST` holds remarks
3. for each frame a part `CAT ` with the kind `CELL`. In it stand two parts `FORM`:
   - `ILBM` with a `BODY`: width / 8 × height × planes bytes. For each row come all its planes, the lowest bit of the pixel first. The highest bit of a byte is the left pixel
   - `8SVX` with a `BODY`: samples of 8 bits with a sign. With two channels all samples of the left one come first

A frame lasts as long as its sound. Without sound the tool shows 10 frames in a second.

## Open questions and notes

- The tool swaps the two halves of the number of a pixel before it looks up the colour, so 1 becomes 16. It gives no reason. So the colours in `CMAP` must stand 16 places apart, or this is a slip.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
