---
id: pixar-tile-codecs
name: "Pixar tile codecs (pix0 to pixA)"
also_known_as: ["pix0", "pix1", "pix2", "pix3", "pix4", "pix5", "pix6", "pix7", "pixA"]
kinds: ["video", "animation", "game graphics, sprite or bitmap font"]
extensions: ["mov"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Pixar"]
first_released: "<=1996"
date_basis: "sourced limit: film files of 19 September 1996 on the disc of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "reverse engineering"]
---

# Pixar tile codecs (pix0 to pixA)

A family of packings by Pixar for pictures with a palette, stored in QuickTime films. They are known from a game about Toy Story. Three of them are known: they build the picture from squares of 4 × 4 pixels.

## How to recognise it

The packing `pix0` to `pix7` or `pixA` in a QuickTime file.

## Versions and variants

| Packing | What is known |
| --- | --- |
| `pix0`, `pix4` | squares without packing |
| `pix1`, `pix2` | seem close to `pix3` |
| `pix3` | list of squares and commands |
| `pix5` | as `pix3`, with a number of the picture |
| `pix6` | probably close to `pix5` |
| `pix7` | seems to use Huffman codes |
| `pixA` | seems not to use squares |

## What opens it

Nothing found besides the game itself.

## Documentation

- MultimediaWiki, [Pixar codecs](https://wiki.multimedia.cx/index.php?title=Pixar_codecs): description
- Kostya's Boring Codec World, [A quick glance at another bunch of codecs](https://codecs.multimedia.cx/?p=3454)

## Samples

- The disc [Toy Story Activity Center](https://archive.org/details/ToyStoryActivityCenterCDROM) has hundreds of films whose endings match the names of the packings, for example `MEDIA/5INAROW/FRARMYA1.M5`, `FRARMYH1.M7`, `FRBACK.M0`, `FRARYD1.MA` and `MARBLART/MOVIES/MABACK.M4`

None of them was opened for this page.

## Original software

- [Toy Story Activity Center](https://archive.org/details/ToyStoryActivityCenterCDROM) (1996), at the Internet Archive. It was not opened for this page

## Related formats

- [QuickTime movie (MOV)](../q/quicktime-movie.md) is the file around it
- [Pixar picture](../p/pixar-picture.md) is another format by Pixar

## Technical specification

**`pix0` and `pix4`:** the picture is cut into squares of 4 × 4 pixels, each stored with its 16 bytes.

**`pix3`:** numbers have the high byte first. The reader keeps a list of squares from picture to picture.

1. Number of squares to put in the list (2).
2. For each: its place in the list (2) and its 16 pixels (16).
3. Commands of 2 bytes, until the picture is full:

| Command c | Meaning |
| --- | --- |
| 0 to 159 | leave c squares as they were in the last picture |
| 160 to 319 | take c − 159 squares from the background picture |
| 320 and up | paint square c − 320 of the list |

The background isn't in the file: the game gives it from somewhere else.

**`pix5`:** in front stands the number of the picture (2) and probably the number of all squares (2). If that value is not 0 and not 0xFFFF, two more numbers of 2 bytes follow. The rest is as in `pix3`.

## Open questions and notes

- The game has readers for `pix0` to `pix7` and `pixA`. Its own films seem to use only `pix0`, `pix3`, `pix4`, `pix5`, `pix7` and `pixA`.
- For `pix5` the description leaves open which of the two values is meant by "that value".
- It doesn't state the order of the squares and of the pixels in a square, or the byte order of the places and commands. Only for the number of squares it says high byte first.
- This rests on one description and a blog post by its writer. No reader was found in na_game_tool, FFmpeg, ScummVM, dexvert or PNGCrushCS, nor in other repositories or with a web search.

## Sources

- Date: [Toy Story Activity Center](https://archive.org/details/ToyStoryActivityCenterCDROM)
- [Pixar codecs](https://wiki.multimedia.cx/index.php?title=Pixar_codecs)
- [A quick glance at another bunch of codecs](https://codecs.multimedia.cx/?p=3454)
