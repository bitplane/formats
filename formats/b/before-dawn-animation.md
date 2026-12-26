---
id: before-dawn-animation
name: "Before Dawn animation"
also_known_as: ["BDI", "Before-Dawn-Info"]
kinds: ["animation"]
extensions: ["bdi", "bds", "16", "img"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Arne Rudolph"]
first_released: "<=1994"
date_basis: "sourced limit: Before Dawn 1.39"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["reverse engineering"]
---

# Before Dawn animation

Animations for Before Dawn, a German screen saver for Atari computers. A picture holds all steps of the movement side by side, like a strip of film. A small file beside it, the "Before-Dawn-Info" file (`.bdi`), says how large a step is and how it moves over the screen.

## How to recognise it

A `.bdi` file is 222 bytes long and has the name of the picture at offset 20, for example `FARBRAD.IMG`. It has no fixed mark at the start, which holds the name of the author.

The ending `.16` was found on one picture with 16 colours. That file is an ordinary [GEM Raster](../g/gem-raster.md) picture of the kind called XIMG.

## Versions and variants

- `.img`: the picture with the steps, a GEM Raster picture. The older ones have 1 plane, the coloured ones are XIMG files with 4 planes.
- `.bdi`: how the animation moves
- `.bds`: sounds for the animation, saved beside the `.bdi` file under the same name. They are for the sound program Crazy Sounds.
- `.16`: a copy of a picture with 16 colours

## What opens it

| Program | What it does |
|---|---|
| Before Dawn (Atari) | shows the animation, in the modules "At the Movies" and "Warp 5 - Mr. Sulu!" |
| Movie-Editor (Atari) | makes and changes the `.bdi` file |
| Konvertor (Windows, closed) | reads `.16` files, by its own list |

The pictures open in any program that reads GEM Raster files.

## Documentation

The files aren't described byte by byte. The handbooks, in German, say what can be set:

- [Text of the Movie-Editor](http://cd.textfiles.com/crawlycrypt1/utility/scrnsavr/dawn139g/module/editor/editor.txt): each setting of a `.bdi` file
- [Handbook of Before Dawn](http://cd.textfiles.com/crawlycrypt1/utility/scrnsavr/dawn139g/dokument/dawn.txt): how the steps must stand in the picture
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which names `.16`

## Samples

- [Animations that come with Before Dawn 1.39](http://cd.textfiles.com/crawlycrypt1/utility/scrnsavr/dawn139g/module/movie/): four `.bdi` files with their pictures, and `disk.16`
- [Animations in 16 colours](http://cd.textfiles.com/crawlycrypt1/utility/scrnsavr/16f_movi/): seven more, and the same `disk.16`

## Original software

- [Before Dawn 1.39](http://cd.textfiles.com/crawlycrypt1/utility/scrnsavr/dawn139g/) (1994) with the Movie-Editor, on the disc Crawly Crypt Collection, volume 1. The same disc is at the [Internet Archive](https://archive.org/details/crawlyvol1)

The program was not run for this page.

## Related formats

- [GEM Raster](../g/gem-raster.md): the format of the pictures

## Technical specification

**The picture.** The steps of one sequence stand side by side and are all of the same size. A picture may hold up to 8 sequences, one below the other. Each step needs a black border, because the program draws the next step over the last one without wiping the screen. For the module "Warp 5 - Mr. Sulu!" there is only one sequence, and below it stands a mask of the same size.

**The `.bdi` file.** Worked out from eleven files with the help of the handbook. Each is 222 bytes long. All numbers have 16 bits, with the high byte first.

| Offset | Bytes | What it is |
|---|---|---|
| 0 | 20 | name of the author, filled up with zeros |
| 20 | 12 | name of the picture. After a short name, rests of an older name can follow the zero |
| 32 | 2 | 0 in all eleven |
| 34 | 2 | number of sequences |
| 36 | 2 | main direction of the movement in degrees |
| 38 | 2 | place where it starts, 4 to 6 seen |
| 40 | 2 | the same for the other axis, 1 to 3 seen |
| 42 | 2 | 0 or 1, probably whether the whole border of the screen is used as a start |
| 44 | 2 | number of objects on the screen, 1 to 10 seen |
| 46 | 176 | 11 lists of 8 numbers, one number for each sequence |

The lists, each of 16 bytes:

| Offset | What it is |
|---|---|
| 46 | 1 for the main direction, 0 for the opposite one |
| 62 | largest width of a move |
| 78 | speed, 1 to 9 |
| 94 | width of a step in dots |
| 110 | number of steps |
| 126 | height of a step in dots |
| 142 | how the sequence runs, 1 in all that are used |
| 158 | probably how many moves pass before the next step is drawn |
| 174, 190, 206 | not sure. The first of these lists has 1 where the largest width of a move is 10 or 25, and 0 otherwise. The other two hold 0. The settings left over are how long the first step stays, whether this depends on the width of the move, and which sequence this one follows |

Width, number and height were compared with the pictures. In `disk.bdi` two sequences have 10 steps of 55 x 40 dots each, and `disk.img` is 550 x 80 dots. `katze.bdi` has 4 steps of 250 x 150, and `katze.img` is 1000 x 150.

## Open questions and notes

- The last three lists, the start settings, and the `.bds` files
- Whether the program looks for the ending `.16` itself

## Sources

- Date: the [text of the Movie-Editor](http://cd.textfiles.com/crawlycrypt1/utility/scrnsavr/dawn139g/module/editor/editor.txt), which gives 1994
- The layout: the eleven `.bdi` files in the two folders under Samples
- [Handbook of Before Dawn](http://cd.textfiles.com/crawlycrypt1/utility/scrnsavr/dawn139g/dokument/dawn.txt)
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
