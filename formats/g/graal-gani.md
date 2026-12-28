---
id: graal-gani
name: "Graal animation (GANI)"
also_known_as: []
kinds: ["animation"]
extensions: ["gani"]
mime_types: []
platforms: ["Windows"]
developers: ["Stefan Knorr"]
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
needs: ["date"]
---

# Graal animation (GANI)

Animations of figures in the online game Graal. A file is plain text. It says which pieces to cut from which pictures and where to put them in every frame. The pictures are separate files, so a player can change head, body or hat.

## How to recognise it

The first line is `GANI0001`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [gani-edit](https://github.com/wijnen/gani-edit) | shows and edits animations in a web browser |
| [gani](https://github.com/heckin-dev/gani) | library for the language Go; see the note below |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Graal Bible: Gani FAQ](https://graalonline.net/Creation/Dev/Gani), with a whole file as an example
- gani-edit, [`gani-edit.js`](https://github.com/wijnen/gani-edit/blob/759c97200169ac751cff7c19fddde4bdf58c844c/gani-edit.js)
- gani for Go, [`gani.go`](https://github.com/heckin-dev/gani/blob/11147e1ebddf0a5b7cf9d44dbf46e4bc30bbad40/gani.go), [`frame.go`](https://github.com/heckin-dev/gani/blob/11147e1ebddf0a5b7cf9d44dbf46e4bc30bbad40/frame.go) and [`settings.go`](https://github.com/heckin-dev/gani/blob/11147e1ebddf0a5b7cf9d44dbf46e4bc30bbad40/settings.go)

## Samples

- [Folder of animations](https://github.com/dustyshouri/dustyshouri.github.io/tree/070541ae60dcda8ae90d2dde414fcf2e746ec3a3/res/ganis), for example [carry.gani](https://github.com/dustyshouri/dustyshouri.github.io/blob/070541ae60dcda8ae90d2dde414fcf2e746ec3a3/res/ganis/carry.gani)
- [classic_wings.gani](https://github.com/xl0g/Graal-Reborn/blob/31b9e97ff98f2ab78f56e94afd728f2cfaf3f535/GANITEMPLATE/res/ganis/classic_wings.gani), from Graal Reborn

## Original software

- [Graal 1.41](https://archive.org/details/graal-v141), Windows, November 2000
- [Clients of 1998 to 2000](https://archive.org/details/graalonline-clients_stinkybear-spos), Windows, from the first one to 1.2.7
- [Collection of clients and servers](https://archive.org/details/nekoroy-graal-files-try2), up to 1.3.9
- [GraalOnline Classic 1.7](https://archive.org/details/graalonline_classic__1_7_android_2_1), Android
- [GraalOnline Classic 1.13](https://archive.org/details/GraalOnline_Classic__1.13_ios_3.0), iOS
- [GraalOnline](https://graalonline.com/download/), the maker's download page

## Related formats

None known.

## Technical specification

Words on a line are divided by spaces or tabs.

**Pieces**, one line each: `SPRITE number picture x y width height name`. The four numbers are the part of the picture in pixels. The picture is a file name, or a word for something that can change: `SPRITES`, `SHIELD`, `HEAD`, `BODY`, `ATTR1` and so on.

**Settings**

| Line | Meaning |
|---|---|
| `LOOP` | start again at the end |
| `CONTINUOUS` | not explained |
| `SINGLEDIRECTION` | only one view, not four |
| `SETBACKTO name` | animation that follows this one |
| `DEFAULTHEAD`, `DEFAULTBODY`, `DEFAULTATTR1`, `DEFAULTPARAM1` … and a value | what to use if the game says nothing else |
| `COLOREFFECT number r g b a` | change the colour of a piece |

**Frames** stand between the lines `ANI` and `ANIEND`. A frame has four lines, for the views up, left, down and right, or one line with `SINGLEDIRECTION`. On a line, the pieces are divided by commas, and each is `number x y`: the number of the piece and its place in pixels. Later pieces cover earlier ones.

After these lines can come:

- `WAIT n`: show the frame n steps longer. A frame lasts one step of 50 ms, so n = 1 makes 100 ms.
- `PLAYSOUND file x y`: play a sound at a place.

An empty line ends the frame.

## Open questions and notes

- The Go library takes the three numbers of a piece in a frame as x, y, number. The example in the FAQ and gani-edit have the number first.
- The length of a step comes from gani-edit. The FAQ sets a frame to 0.05 seconds too, but doesn't explain `WAIT`.

## Sources

- Date: no source
- [Graal Bible: Gani FAQ](https://graalonline.net/Creation/Dev/Gani)
- [`gani-edit.js`](https://github.com/wijnen/gani-edit/blob/759c97200169ac751cff7c19fddde4bdf58c844c/gani-edit.js)
- [`gani.go`](https://github.com/heckin-dev/gani/blob/11147e1ebddf0a5b7cf9d44dbf46e4bc30bbad40/gani.go)
- [`frame.go`](https://github.com/heckin-dev/gani/blob/11147e1ebddf0a5b7cf9d44dbf46e4bc30bbad40/frame.go)
- [`settings.go`](https://github.com/heckin-dev/gani/blob/11147e1ebddf0a5b7cf9d44dbf46e4bc30bbad40/settings.go)
- Maker: [Graal 1.41](https://archive.org/details/graal-v141), which names Stefan Knorr as lead programmer
