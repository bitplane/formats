---
id: 3do-stream
name: "3DO stream"
also_known_as: ["FILM", "3DO STR", "DataStream"]
kinds: ["video"]
extensions: ["str", "film", "stream"]
mime_types: []
platforms: ["3DO"]
developers: ["The 3DO Company"]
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
needs: ["date", "samples", "official document"]
---

# 3DO stream

The films of games for the 3DO console. A stream is a row of parts for pictures, sound, control and filling. The pictures are mostly in Cinepak.

## How to recognise it

No fixed signature. The first part is mostly `SHDR`, `FILM`, `SNDS` or `CTRL`, high byte first, followed by its size.

## Versions and variants

- Way of the Warrior names its files `.film`. They start with `SHDR`
- Shockwave names its files `.stream`. Their Cinepak pictures have 8 more bytes after the number of strips, whose meaning isn't known, and the sound is stored as signed numbers of 16 bits

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays the films in the 3DO version of a Sherlock Holmes game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- MultimediaWiki, [Shockwave Stream](https://wiki.multimedia.cx/index.php?title=Shockwave_Stream): the files of Shockwave
- ScummVM, [`3do_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/3do_decoder.cpp): reader
- Reverse Engineering Wiki, [Way of the Warrior FILM](https://rewiki.miraheze.org/wiki/Way_of_the_Warrior_FILM): names of the parts

## Samples

None recorded yet.

## Original software

- The Lost Files of Sherlock Holmes: The Case of the Serrated Scalpel, for the 3DO

## Related formats

- [Cinepak](../c/cinepak.md), for the pictures
- [Duck video of Star Control II (3DO)](../s/star-control-2-duck-video.md) is another film format on this console

## Technical specification

Numbers have the high byte first. A **part:** name (4), size with these 8 bytes (4), data.

| Name | Meaning |
| --- | --- |
| `FILM` | pictures |
| `SNDS` | sound |
| `CTRL` | control |
| `FILL` | filling, so that parts keep to the blocks of the disc |
| `SHDR` | head of the stream |
| `DACQ`, `JOIN` | other data |

**`FILM`:** time in 1/240 second (4), number, mostly 0 (4), second name (4). Then:

- `FHDR`, the head: 4 unknown bytes, packing (4 letters, `cvid` for Cinepak), height (4), width (4), units of time (4), number of pictures (4)
- `FRME`, a picture: 4 unknown bytes, size (4), the picture

**`SNDS`:** time (4), number of the sound track (4), second name (4). Then:

- `SHDR`, the head: six numbers (4 each) that aren't known, samples in a second (4), channels (4), packing (4 letters: `SDX2` or `ADP4`), two more numbers (4, 4)
- `SSMP`: size (4), sound

ScummVM reads the sizes of the parts as they are. The rest of a part after the picture or sound is filling.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Shockwave Stream](https://wiki.multimedia.cx/index.php?title=Shockwave_Stream)
- [`3do_decoder.cpp`](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/video/3do_decoder.cpp)
- [Way of the Warrior FILM](https://rewiki.miraheze.org/wiki/Way_of_the_Warrior_FILM)
