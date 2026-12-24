---
id: binding-of-isaac-anm2
name: "The Binding of Isaac animation (ANM2)"
also_known_as: []
kinds: ["animation"]
extensions: ["anm2"]
mime_types: []
platforms: ["Windows", "Mac OS", "Linux"]
developers: ["Nicalis"]
first_released: "2014"
date_basis: "sourced limit: the year of the game"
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

# The Binding of Isaac animation (ANM2)

The movements of figures and signs in the game The Binding of Isaac: Rebirth. The file is XML text. It says which pieces of which pictures are shown when, where, how large and in what tint.

## How to recognise it

The text `<AnimatedActor>`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Animation editor of the game | comes with the game and makes the files |
| [Anm2Ed](https://github.com/ShweetsStuff/anm2ed) (C++, partly AI-written) | shows and changes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [IsaacDocs: ANM2 files](https://github.com/wofsauge/IsaacDocs/blob/a75b6b11f85069926fd119b5c2eae383e862568a/docs/xml/Anm2_files.md), by players of the game

## Samples

The files are part of the game.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From IsaacDocs. The text is built like this:

- `AnimatedActor`
  - `Info`: who made the file and when, `Version`, and `Fps`, the pictures in a second
  - `Content`: `Spritesheets` (`Path`, `Id`), `Layers` (`Name`, `Id`, `SpritesheetId`), `Nulls` (`Name`, `Id`) and `Events` (`Name`, `Id`)
  - `Animations`, with the name of the usual one in `DefaultAnimation`
    - `Animation`: `Name`, `FrameNum` (length), `Loop`
      - `RootAnimation`: moves all layers together
      - `LayerAnimations`, with a `LayerAnimation` for each layer: `LayerId`, `Visible`
      - `NullAnimations`, with `NullAnimation`: moves a thing that isn't in the file, such as an object that the figure holds
      - `Triggers`, with `Trigger`: `EventId` and `AtFrame`, for a sound or an attack

All movements consist of `Frame` elements:

| Value | Meaning |
|---|---|
| `XPosition`, `YPosition` | place |
| `Delay` | how many frames it lasts |
| `Visible` | `true` or `false` |
| `XScale`, `YScale` | size in percent; below 0 the picture is mirrored |
| `Rotation` | angle in degrees, clockwise |
| `RedTint`, `GreenTint`, `BlueTint`, `AlphaTint` | how much of each colour is left, 0 to 255 |
| `RedShift`, `GreenShift`, `BlueShift` | how much of each colour is added |
| `Interpolated` | `true`: the values change step by step until the next `Frame` |
| `XCrop`, `YCrop`, `Width`, `Height` | the piece of the picture; only in layers |
| `XPivot`, `YPivot` | the point that is placed and around which the piece turns; only in layers |

## Open questions and notes

None recorded yet.

## Sources

- [TrID's list](https://mark0.net/soft-trid-deflist.html): the mark
- Date: <https://en.wikipedia.org/wiki/The_Binding_of_Isaac:_Rebirth>
- [IsaacDocs: ANM2 files](https://github.com/wofsauge/IsaacDocs/blob/a75b6b11f85069926fd119b5c2eae383e862568a/docs/xml/Anm2_files.md)
