---
id: nikita-nav
name: "Nikita NAV"
also_known_as: ["Navi"]
kinds: ["video", "animation"]
extensions: ["nav"]
mime_types: []
platforms: ["Windows"]
developers: ["Nikita"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "software that opens it"]
---

# Nikita NAV

The films of Parkan: The Imperial Chronicles, a space game by the Russian maker Nikita. In substance it is an AVI file with another frame around it: the pictures use the usual Windows packings.

## How to recognise it

`Navi` at the start.

## Versions and variants

None recorded.

## What opens it

Nothing found besides the game itself.

## Documentation

- MultimediaWiki, [Nikita NAV](https://wiki.multimedia.cx/index.php?title=Nikita_NAV): description

## Samples

None recorded yet.

## Original software

- [Parkan: The Imperial Chronicles](https://archive.org/details/parkan-dejiny-imperia) in Czech, as Parkan: Dějiny Impéria (1998). It was not opened for this page

## Related formats

- [Audio Video Interleave (AVI)](../a/audio-video-interleave.md) has the same heads for pictures and sound

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `Navi` |
| 4 | 4 | number of blocks of sound |
| 8 | 4 | size of a block of sound |
| 12 | 4 | size of all the sound |
| 16 | 4 | number of pictures |
| 20 | 4 | packing of the pictures (4 letters) |
| 24 | 4 | unknown |
| 28 | 40 | `BITMAPINFOHEADER`, the head of a Windows bitmap |
| 68 | 12 | unknown |
| 80 | 18 | `WAVEFORMATEX`, the head of Windows sound |
| 98 | 2 | unknown |
| 100 | | palette with 4 bytes for each colour, if there is one |

After the head comes a table with 20 bytes for each picture:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | place of the sound |
| 4 | 4 | place of the picture |
| 8 | 4 | flags: 1 there is a picture, 2 there is sound, 4 the picture stands alone |
| 12 | 4 | size of the picture |
| 16 | 4 | size of the sound |

The data of pictures and sound has no heads of its own. It goes to the packing named in the head, mostly Indeo 3 or Microsoft RLE.

The time of a picture isn't stored. It follows from the size of a block of sound and the bytes of sound in a second.

## Open questions and notes

- The description doesn't say what the places in the table count from, nor the number of colours in the palette.
- This rests on one description. No reader was found in na_game_tool, FFmpeg, ScummVM, dexvert or PNGCrushCS, nor in other repositories or with a web search.

## Sources

- Date: <https://en.wikipedia.org/wiki/Parkan:_The_Imperial_Chronicles>
- [Nikita NAV](https://wiki.multimedia.cx/index.php?title=Nikita_NAV)
