---
id: golem-intro-xfl
name: "XFL film (introduction of Golem)"
also_known_as: []
kinds: ["animation"]
extensions: ["xfl"]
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

# XFL film (introduction of Golem)

The opening film of a game called Golem. Sound and plain pictures in eight planes take turns.

## How to recognise it

There is no signature. The letters `CMAP` can be found at offset 2512.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV EOFDEC](https://nihav.org/eofdec.html) | converts pictures and sound |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2), file `src/input/decoders/golem.rs`: a reader
- [Note by the reader's author](https://codecs.multimedia.cx/2025/09/new-obscure-formats/), September 2025: the game itself uses `.xfl` files with bare frames; the kind on this page, with sound and palettes, belongs to a player with scenes from the game

## Samples

None recorded yet.

## Original software

- [Golem, playable demo](https://archive.org/details/Golem_The_demo-playable_1997_Underground_AGA_PD_h_FTH), Amiga with AGA, Underground, 1997

It is probably the game that is meant. The player with the film was not found, and the demo was not opened for this page.

## Related formats

None known.

## Technical specification

There is no head. The file is a row of blocks of 67,290 bytes, one for each frame:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2500 | sound: 8 bits with a sign, one channel, 25,000 samples in a second. That is a tenth of a second |
| 2500 | 12 | unknown |
| 2512 | 778 | `CMAP`, a size (4 bytes, high byte first) and so many bytes of palette: red, green, blue up to 255. Without `CMAP` the old palette stays |
| 3290 | 64,000 | picture |

The picture has 320 × 200 pixels in 256 colours. Eight planes of 8000 bytes follow one another, that for the lowest bit first. A row has 40 bytes, the highest bit is the left pixel, and the top row comes first.

## Open questions and notes

- The block `CMAP` has the same form as in IFF pictures.
- This rests on one reader. No search for a second one was made.

## Sources

- Platform: [note by the reader's author](https://codecs.multimedia.cx/2025/09/new-obscure-formats/)
- Date: no source
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2)
