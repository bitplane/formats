---
id: deskscapes-dream
name: "DeskScapes Dream"
also_known_as: ["Stardock Dream"]
kinds: ["animation", "document, catalogue or container"]
extensions: ["dream"]
mime_types: []
platforms: ["Windows"]
developers: ["Stardock"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples"]
---

# DeskScapes Dream

An animated desktop background for the program DeskScapes by Stardock. One file holds videos, pictures or program code, together with a title, a small preview and details of the author.

## How to recognise it

The filename ends in `.dream`. How the file begins is not recorded.

## Versions and variants

The help for DeskScapes 3 names these kinds:

- **Single video**: one MPEG, WMV or AVI file that runs in a loop.
- **Triggered video**: several videos, each with the time of day at which it starts.
- **Dynamic**: a Windows program library (DLL), for 32 bits, 64 bits or both, that draws the background.
- **Hybrid**: a text file with the ending `.hybrid` and the pictures it moves about.

## What opens it

| Program | What it does |
|---|---|
| DeskScapes | shows Dreams on the desktop |
| DreamMaker, part of DeskScapes | makes Dreams |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Hybrid Dream Format](https://stardock.com/products/deskscapes/helpds325/appx_a_hybrid_dream_format.htm), by Stardock, describes the text file of a hybrid Dream
- [DreamMaker](https://stardock.com/products/deskscapes/helpds325/dreammaker.htm), by Stardock, lists what goes into a Dream

## Samples

None recorded yet.

## Original software

- DeskScapes, sold by [Stardock](https://www.stardock.com/products/deskscapes/)

## Related formats

- [WindowBlinds animation (NWA)](../w/windowblinds-animation.md), the moving pictures of hybrid Dreams
- [WindowBlinds skin](../w/windowblinds-skin.md), by the same maker. The `.nwa` pictures of hybrid Dreams can be made with its skin editor.

## Technical specification

The layout of the `.dream` file itself is not described in the help. DeskScapes unpacks its parts into a folder named `ExtractedData`.

### Details in the package
DreamMaker asks for a name, a description and a preview picture in JPEG or PNG format, at most 256 × 256 pixels. It also asks for the author's name, web address, copyright and permissions.

### The `.hybrid` file
A text file with sections in square brackets and lines of the form `name = value`. A semicolon starts a remark.

`[Hybrid]` holds the settings for the whole background:

| Name | Meaning |
|---|---|
| `BaseTimer` | pictures per second |
| `HybridWidth`, `HybridHeight` | size for which the Dream was drawn; both or neither |
| `HybridCropMode` | the part that stays visible when the screen has another shape |

The crop mode is 0 for the middle, 1 left, 2 right, 3 top, 4 bottom, 5 top left, 6 top right, 7 bottom left and 8 bottom right.

`[Image1]` up to `[Image25]` name the pictures:

| Name | Meaning |
|---|---|
| `Image` | file name of a PNG, JPEG or NWA picture |
| `ImageHasAlpha` | 1 if it has transparency; not needed for NWA |
| `Width`, `Height` | replace the real size; not for NWA |

`[Layer1]` up to `[Layer50]` place the pictures on the screen:

| Name | Meaning |
|---|---|
| `ImageIndex` | number of the picture, 1 to 25 |
| `X`, `Y` | position |
| `XAlignment`, `YAlignment` | how the position is counted, see below |
| `Width`, `Height` | 0 for the size of the picture; a negative number is per cent of the screen |
| `TileMode` | 1 repeats the picture instead of stretching it |
| `MinAnimationLoop` | shortest pause between two runs of the animation, in frames |
| `AnimationGap` | pause between two runs; a negative number means a random pause up to this value, added to the shortest one |
| `StartingFrame` | the frame to which the loop returns |
| `StartAngle`, `AngleIncrement` | angle at the start, and turn for each frame |
| `RotateDirection` | direction of the turn |
| `RotateXOffset`, `RotateYOffset` | point about which it turns |

The alignment is 0 from the left, 1 from the right, 2 from the middle. With 3, 4 and 5 the position is a share of the screen in thousandths, counted from the same three places. For `YAlignment` the places are top, bottom and middle.

### NWA pictures
An `.nwa` file holds one picture or a row of them as an animation. Stardock's NWABuild makes it from numbered PNG files, or from uncompressed 32-bit TGA files, with a setting for the quality. Its layout is not described.

## Open questions and notes

- The help writes `Yalignment` with a small a. It doesn't say what `RotateDirection` takes as values.
- A dynamic Dream contains program code that runs on the computer.
- The free development kit for dynamic Dreams was not looked at.
- The forum of the maker refuses automated readers, so its articles about Dreams were not read.
- Still to find: layout of the package

## Sources

- Date: no source
- [DeskScapes guide, Hybrid Dream Format](https://stardock.com/products/deskscapes/helpds325/appx_a_hybrid_dream_format.htm)
- [DeskScapes guide, DreamMaker](https://stardock.com/products/deskscapes/helpds325/dreammaker.htm)
- [DeskScapes guide, Welcome](https://stardock.com/products/deskscapes/helpds325/welcome.htm)
