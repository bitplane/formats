---
id: hag-ss4m
name: "HAG SS4M"
also_known_as: []
kinds: ["raster"]
extensions: ["ss"]
mime_types: []
platforms: ["DOS"]
developers: ["Sanctuary Woods"]
first_released: "<=1995"
date_basis: "sourced limit: the files of The Riddle of Master Lu are of July to September 1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["hagSS4M"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# HAG SS4M

A picture from the data files (`.hag`) of two DOS games by Sanctuary Woods, Ripley's Believe It or Not!: The Riddle of Master Lu and Orion Burger.

## How to recognise it

Extension `.ss`. Files begin with `SS4M` (Game Extractor).

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| Game Extractor (Java) | decodes the picture: 256 colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: hagSS4M](https://sembiance.com/fileFormatSamples/image/hagSS4M/)

## Original software

The Riddle of Master Lu, DOS, 1995:

- [Demo](https://archive.org/details/Riddle_demo), July 1995
- [Larger demo](https://archive.org/details/Riddle_201307), with `RESOURCE/GLOBAL.HAG` and three more `.HAG` files
- [Edition by U.S. Gold](https://archive.org/details/Ripleys_Believe_it_or_not_-_The_Riddle_of_Master_Lu_1995_U.S._Gold), with `GLOBAL.HAG`, `SECTION2.HAG` to `SECTION9.HAG` and a preview of Orion Burger
- [Edition by Kixx](https://archive.org/details/Ripleys_Believe_It_or_Not_The_Riddle_of_Master_Lu_Kixx__Europe)
- [German edition](https://archive.org/details/the-riddle-of-master-lu-1995-german-pc-big-box-cd)

Orion Burger, 1996:

- [Demo](https://archive.org/details/OrionBurgerDemo), DOS
- [Large demo](https://archive.org/details/Orion_Burger_demo_big), DOS
- [The game](https://archive.org/details/orion-burger), DOS, with `RESOURCE/GLOBAL.HAG` and `SECTION1.HAG` to `SECTION9.HAG`
- [American edition](https://archive.org/details/orion-burger-usa), Classic Mac OS

None of them was opened for this page.

## Related formats

None recorded yet.

## Technical specification

From Game Extractor: `SS4M`, a number, and then blocks, each with a 4-letter name and its length. The palette block has the number of colours, then the colours with 6 bits per colour part.

## Open questions and notes

None recorded yet.

## Sources

- Date: [the demo of The Riddle of Master Lu](https://archive.org/details/Riddle_demo)
- Games: [`Plugin_HAG.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_HAG.java)
- [Game Extractor](https://github.com/wattostudios/GameExtractor), `HAG_SS_SS4M`
