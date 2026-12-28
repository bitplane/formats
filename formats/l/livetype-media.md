---
id: livetype-media
name: "LiveType media"
also_known_as: ["LiveFont", "LTLF", "LTOB", "LTTX", "LTFX", "AFD", "AFP"]
kinds: ["animation", "font"]
extensions: ["ltlf", "ltob", "lttx", "ltfx", "lttm", "afd", "afp"]
mime_types: []
platforms: ["macOS"]
developers: ["Apple"]
first_released: "<=2003"
date_basis: "sourced limit: the data discs of the first version are dated 2003"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# LiveType media

The ready-made moving parts for Apple's title program LiveType. The best known are the LiveFonts, in which every letter is a small film. There are also moving objects, moving backgrounds and effects.

## How to recognise it

By the ending. No signature was found.

## Versions and variants

| Ending | Content |
|---|---|
| `.ltlf` | LiveFont: animated letters |
| `.ltob` | object: an animation that can be laid over a film |
| `.lttx` | texture: a moving background that fills the picture |
| `.ltfx` | effect |
| `.lttm` | template: a whole LiveType project |

A `.ltlf`, `.ltob` or `.lttx` is a folder that looks like one file on a Mac.

Older media come as a pair of files instead of a single one: `.afd` has the full data, and `.afp` has small preview pictures.

## What opens it

| Program | What it does |
|---|---|
| LiveType | Apple's own program; its helper FontMaker makes new LiveFonts |

## Documentation

- [LiveType 2 User Manual](https://archive.org/details/manualzilla-id-6861460) (Apple, 2005)

## Samples

- On the DVD of [Final Cut Studio 5.1](https://archive.org/details/final-cut-studio-5.1), folder `LiveType Extras/Fontmaker Samples`, each a folder with the files `data`, `proxy` and `Preview.mov`: [`TV Sample.ltlf/data`](https://archive.org/download/final-cut-studio-5.1/DVD%20%5BFinal%20Cut%20Studio%5D.iso/Final%20Cut%20Studio/Extras.localized/LiveType%20Extras/Fontmaker%20Samples/Bitmap%20LiveFont%20Sample/Extra/TV%20Sample.ltlf/data) (2,282,872 bytes), [`Sketch Oval Sample.ltob/data`](https://archive.org/download/final-cut-studio-5.1/DVD%20%5BFinal%20Cut%20Studio%5D.iso/Final%20Cut%20Studio/Extras.localized/LiveType%20Extras/Fontmaker%20Samples/Object%20Sample/Extra/Sketch%20Oval%20Sample.ltob/data) (2,935,001 bytes), [`Pond Sample.lttx/data`](https://archive.org/download/final-cut-studio-5.1/DVD%20%5BFinal%20Cut%20Studio%5D.iso/Final%20Cut%20Studio/Extras.localized/LiveType%20Extras/Fontmaker%20Samples/Texture%20Sample/Extra/Pond%20Sample.lttx/data) (1,704,457 bytes)
- Of the older kind, on [disc 1 of the LiveType Data](https://archive.org/details/live-type-data-1-of-2-v-1.0-691-4398-a): [`Computer.afd`](https://archive.org/download/live-type-data-1-of-2-v-1.0-691-4398-a/LiveType%20Data%201%20of%202%20V1.0%20691-4398A.iso/LiveType%20Data%201/LiveType%20Data/Computer.afd) (9,871,621 bytes), [`Timer.afd`](https://archive.org/download/live-type-data-1-of-2-v-1.0-691-4398-a/LiveType%20Data%201%20of%202%20V1.0%20691-4398A.iso/LiveType%20Data%201/LiveType%20Data/Timer.afd) (19,489,335 bytes)

## Original software

- LiveType Data, version 1.0 (2003), two discs with the media: [disc 1](https://archive.org/details/live-type-data-1-of-2-v-1.0-691-4398-a), [disc 2](https://archive.org/details/live-type-data-2-of-2-v-1.0-691-4398-a)
- [LiveType Media 1](https://archive.org/details/691-5391-A2ZLiveType_Media_1._v1.0_DVD_DL), a later disc
- [Final Cut Studio 5.1](https://archive.org/details/final-cut-studio-5.1) (2006): the disc set, with LiveType; its papers include "Creating LiveFonts"

## Related formats

- [LiveType project](../l/livetype-project.md): the titles made with these parts

## Technical specification

No description was found.

## Open questions and notes

- "Creating LiveFonts" on the Final Cut Studio discs may say more about the files. It was not read.

## Sources

- [LiveType 2 User Manual](https://archive.org/details/manualzilla-id-6861460)
