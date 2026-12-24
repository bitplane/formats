---
id: murder-film
name: "IFF FILM (Amiga)"
also_known_as: ["AGMSFilm", "Murder FILM", "IFF FILM"]
kinds: ["animation"]
extensions: ["film"]
mime_types: []
platforms: ["Amiga"]
developers: ["Alexander G. M. Smith"]
first_released: "1993"
date_basis: "sourced: the documents of the first programs, AGMSMakeFilm and AGMSPlayFilm, have the copyright year 1993"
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

# IFF FILM (Amiga)

Animations with sound for the Amiga, made to be played straight from the disk. Alexander G. M. Smith wrote the programs AGMSMakeFilm, AGMSPlayFilm and AGMSBreakFilm for them. A game with the name Murder by Ken Isley, told in filmed scenes, uses the format, too. The films are IFF files of the seldom used kind `LIST`: the properties of picture and sound stand once at the start, and each frame is a pair of an `ILBM` and an `8SVX`.

## How to recognise it

The file starts with the letters `LIST`, and `FILM` stands at offset 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it |
| [film.datatype](https://aminet.net/util/dtype/filmdtc016.lha) (Amiga) | shows it in programs that use datatypes |
| [AGMSPlayFilm](https://aminet.net/gfx/show/AGMSFilm2.lha) (Amiga) | plays it from the disk |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/mfilm.rs`: a reader
- Alexander G. M. Smith: `AGMSFilm.doc` in [AGMSFilm2.lha](https://aminet.net/gfx/show/AGMSFilm2.lha), a description by the author
- Roland Mainz: `dispatch.c` and `film.datatype.doc` in [filmdtc016.lha](https://aminet.net/util/dtype/filmdtc016.lha) ([readme](https://aminet.net/util/dtype/filmdtc016.readme)), a reader for the Amiga

## Samples

None recorded yet.

## Original software

- AGMSMakeFilm, AGMSPlayFilm and AGMSBreakFilm: [AGMSFilm2.lha](https://aminet.net/gfx/show/AGMSFilm2.lha) on Aminet, free

## Related formats

- [ILBM](../i/ilbm.md): the format of the pictures
- [IFF ANIM](../i/iff-anim.md): the usual animation format of the Amiga
- [ANBM (IFF animated bitmap)](../i/iff-anbm-animated-bitmap.md): also a `LIST` of pictures, for Deluxe Video

## Technical specification

Numbers have the high byte first, and parts are built as in every IFF file: name (4 letters), size of the data (4 bytes), data.

1. `LIST`, size, `FILM`. The rest of the file lies inside
2. some parts `PROP` with a kind of 4 letters:
   - `ILBM` holds `BMHD`, `CMAP` and maybe `CAMG` (the screen mode) as in [ILBM](../i/ilbm.md). There are 1 to 6 planes and no packing. The author used pictures in HAM mode
   - `8SVX` holds `VHDR` and `CHAN`. In `VHDR` the first number (4 bytes) is the number of samples for one frame, the second is 0, and at 12 stand the samples in a second (2 bytes). `CHAN` is 2 or 4 for one channel, 6 for two
   - `LIST` holds remarks
3. for each frame a part `CAT ` with the kind `CELL`. In it stand two parts `FORM`:
   - `ILBM` with maybe a `CMAP`, which gives new colours from this frame on, and a `BODY`: width / 8 × height × planes bytes. For each row come all its planes, the lowest bit of the pixel first. The highest bit of a byte is the left pixel
   - `8SVX` with a `BODY`: samples of 8 bits with a sign. With two channels all samples of the left one come first

All frames have the same size in bytes, and picture and sound stand at the same places in each. So a player can read them from the disk at an even speed.

A frame lasts as long as its sound. Without sound the tool shows 10 frames in a second.

## Open questions and notes

- The tool swaps the two halves of the number of a pixel before it looks up the colour, so 1 becomes 16. It gives no reason. film.datatype takes the numbers as they are.
- film.datatype rounds the number of frames in a second to a whole number, and it rounds the width up to a multiple of 16. NihAV takes neither step, and refuses a `CMAP` or other parts in a frame.

## Sources

- Date: `AGMSMakeFilm.doc` in <https://aminet.net/gfx/show/AGMSFilm2.lha>
- <https://aminet.net/util/dtype/filmdtc016.lha>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
